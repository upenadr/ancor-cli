import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import "./AncorManagement.css";
import {
  FormControl,
  InputLabel,
  Input,
  FormHelperText,
  Select,
  Option,
  MenuItem,
  Menu,
} from "@mui/material";
import Backdrop from "@mui/material/Backdrop";
import Sidebar from "../Sidebar/Sidebar";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { recentActivity } from "../../Config/ConfigService";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Button } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import { Prev } from "react-bootstrap/esm/PageItem";

const drawerWidth = 200;

function AncorManagement({ fetchData, setMessage, setFlag }) {
  const [command, setCommand] = useState({
    isUpdateMongo: true,
    isUpdateRedis: false,
    isUpdateSql: false,
    createAgentModule: false,
    signAgentModule: false,
    clearContentCache: false,
    createPackageBuild: false,
    updatePackageBuild: false,
  });

  let methodName;
  let parameterset = [];
  let apiResponse = false;
  let cpu_architecture = ["all", "x64", "x86"];
  let osType = [
    "all",
    "Linux RPM",
    "Linux Debian",
    "Linux Alpine",
    "Windows",
    "MacOS",
    "AIX",
  ];
  const [name, setName] = useState("Mongo");
  const [isValid, setIsValid] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loginId, setLoginId] = useState("");
  const [accountName, setAccountName] = useState("");
  const [architecture, setArchitecture] = useState("all");
  const [type, setType] = useState("all");
  const [accountList, setAccountList] = useState([]);
  const [borderRed, setBorderRed] = useState(false);
  const [typeCopy, setTypeCopy] = useState("all");
  const [architectureCopy, setArchitectureCopy] = useState("all");

  const [openBackdrop, setOpenBackdrop] = useState(false);
  const [state, setState] = useState({
    vertical: "top",
    horizontal: "center",
    open: false,
  });

  const UpdatePassword = async () => {
    apiResponse = false;
    if (
      password === confirmPassword &&
      password.length > 0 &&
      confirmPassword.length > 0
    ) {
      if (command.isUpdateMongo) {
        methodName = "updateMongoPassword";
      } else if (command.isUpdateRedis) {
        methodName = "updateRedisPassword";
      } else {
        methodName = "updateMySQLPassword";
      }

      parameterset = [
        {
          parameter: [
            {
              key: "password",
              value: password,
            },
            {
              key: "confirmpassword",
              value: confirmPassword,
            },
          ],
        },
      ];
      const res = await fetchData(methodName, parameterset, apiResponse);
      setLoading(true);
      if (res) {
        setConfirmPassword("");
        setPassword("");
        setUpdateSuccess(true);
      } else {
        setLoading(false);
      }
    }
  };

  const PackageBuild = async () => {
    apiResponse = false;
    let osType;
    let arch;
    setLoading(true);
    setOpenBackdrop(true);
    console.log(architectureCopy, typeCopy, "arc,type");
    methodName = command.createPackageBuild
      ? "createPackageBuild"
      : "updateBuild";
  osType=type?.length===0?typeCopy:type;
    osType =
      osType === "Linux Debian"
        ? "dpkg"
        : osType === "Linux Alpine"
        ? "apk"
        : osType === "Linux RPM"
        ? "rpm"
        : osType === "Windows"
        ? "exe"
        : osType === "MacOS"
        ? "osx"
        : osType === "AIX"
        ? "aix"
        : "all";
    arch = architecture.length === 0 ? architectureCopy : architecture;
    parameterset = [
      {
        parameter: [
          ...(loginId ? [{ key: "loginid", value: loginId }] : []),
          ...(accountName ? [{ key: "account", value: accountName }] : []),
          ...(osType ? [{ key: "type", value: osType }] : []),
          ...(arch ? [{ key: "architecture", value: arch }] : []),
        ],
      },
    ];

    const res = await fetchData(methodName, parameterset, apiResponse);

    if (res) {
      setMessage("success");
      setFlag(true);
      setAccountList("");
      setAccountName("");
      setLoginId("");
      setLoading(false);
      setOpenBackdrop(false);
    } else {
      setLoading(false);
      setOpenBackdrop(false);
    }
  };

  const AgentActions=async()=>{
    apiResponse = false;
    methodName=command.signAgentModule?"signAgentModules":command.clearContentCache?"clearContentCache":command.createAgentModule?"createAgentModules":""
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
  }
  const handleEmailValidation = async (e) => {
    const isValidEmail = /^[\w-\.]+@([\w-]+\.)+[\w-]{3}$/g;
    console.log(loginId, "loginid");
    if (e.target.value !== undefined && e.target.value.match(isValidEmail)) {
      apiResponse = true;
      methodName = "getadminaccountinfo";
      parameterset = [
        {
          parameter: [
            {
              key: "loginid",
              value: e.target.value,
            },
          ],
        },
      ];
      const res = await fetchData(methodName, parameterset, apiResponse);
      const response = res.data[0][e.target.value];
      if (response && response !== undefined) {
        setAccountList([]);
        response.forEach((item) => {
          setAccountList((prev) => [...prev, item.accountinfo.name]);
        });
      }

      setIsValid(true);
      setLoginId(e.target.value);
    } else {
      setIsValid(false);
    }
  };

  const handleDisabledselect = () => {
    if (!isValid) {
      setBorderRed(true);
    } else {
      setBorderRed(false);
    }
  };

  useEffect(() => {
    const getStatus = async () => {
      if (updateSuccess) {
        let auth="/AnchorWebService/healthcheck"
        const tomcatStatus = await recentActivity(auth);
        if (tomcatStatus.status === 200) {
          setLoading(false);
          setUpdateSuccess(false);
          setOpenBackdrop(false);
          setMessage("Password updated successfully");
          setFlag(true);
        } else {
          setOpenBackdrop(true);
          setLoading(true);
        }
      }
    };

    const intervalId = setInterval(() => {
      getStatus();
    }, 5000);

    return () => clearInterval(intervalId);
  }, [updateSuccess]);

  

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <div>
        {loading && (
          <Backdrop
            sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }}
            open={openBackdrop}
          >
            <CircularProgress color="inherit" />
          </Backdrop>
        )}
      </div>

      <div className="title">Ancor Management</div>

      <div className="description">
        Manage your passwords and agent installations
      </div>

      <div className="serviceContainer">
        <div className="innerContainer">
          <span className="container-span">
            <span>
              <div
                style={{
                  width: "100%",
                  height: "70vh",
                  position: "relative",
                }}
              >
                <Drawer
                  sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                      width: drawerWidth,
                      boxSizing: "border-box",
                      position: "absolute",
                      height: "79.8vh",
                      zIndex: 0,
                    },
                  }}
                  variant="permanent"
                  anchor="left"
                >
                  <Toolbar style={{ minHeight: "0px" }} />
                  <List
                    style={{
                      marginTop: "70px",
                      minWidth: "25px",
                      paddingTop: "0px",
                      paddingBottom: "0px",
                    }}
                  >
                    <div className="actions">
                      <b>Passwords</b>
                    </div>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: true,
                          isUpdateRedis: false,
                          isUpdateSql: false,
                          createAgentModule: false,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: false,
                        }),
                          setName("Mongo"),
                          setConfirmPassword(""),
                          setPassword("");
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-key"></i>
                        </ListItemIcon>
                        <ListItemText>Mongo Password</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: true,
                          isUpdateSql: false,
                          createAgentModule: false,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: false,
                        }),
                          setName("Redis"),
                          setConfirmPassword(""),
                          setPassword("");
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-key"></i>
                        </ListItemIcon>
                        <ListItemText>Redis Password</ListItemText>
                      </ListItemButton>
                    </ListItem>

                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: false,
                          isUpdateSql: true,
                          createAgentModule: false,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: false,
                        }),
                          setName("My SQL"),
                          setConfirmPassword(""),
                          setPassword("");
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-repeat"></i>
                        </ListItemIcon>
                        <ListItemText>My SQL Password</ListItemText>
                      </ListItemButton>
                    </ListItem>
                  </List>
                  <List
                    style={{
                      marginTop: "70px",
                      minWidth: "25px",
                      paddingTop: "0px",
                      paddingBottom: "0px",
                    }}
                  >
                    <div className="advanced-actions">
                      <b>Agent Actions</b>
                    </div>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: false,
                          isUpdateSql: false,
                          createAgentModule: true,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: false,
                        });
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-powerpoint-o"></i>
                        </ListItemIcon>
                        <ListItemText>Create Agent Modules</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: false,
                          isUpdateSql: false,
                          createAgentModule: false,
                          signAgentModule: true,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: false,
                        });
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-code-o"></i>
                        </ListItemIcon>
                        <ListItemText>Sign Agent Modules</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: false,
                          isUpdateSql: false,
                          createAgentModule: false,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: true,
                          updatePackageBuild: false,
                        }),
                          setArchitectureCopy(architecture),
                          setTypeCopy(type),
                          setLoginId(""),
                          // setArchitecture(""),
                          setAccountName(""),
                          // setType("");
                        setAccountList([]);
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-image-o"></i>
                        </ListItemIcon>
                        <ListItemText>Create Package Build</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      className="list-item"
                      onClick={() => {
                        setCommand({
                          isUpdateMongo: false,
                          isUpdateRedis: false,
                          isUpdateSql: false,
                          createAgentModule: false,
                          signAgentModule: false,
                          clearContentCache: false,
                          createPackageBuild: false,
                          updatePackageBuild: true,
                        }),
                          setArchitectureCopy(architecture),
                          setTypeCopy(type),
                          setLoginId(""),
                          // setArchitecture(""),
                          setAccountName(""),
                          // setType("");
                        setAccountList([]);
                      }}
                    >
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-image-o"></i>
                        </ListItemIcon>
                        <ListItemText>Create Update Build</ListItemText>
                      </ListItemButton>
                    </ListItem>
                  </List>
                  <List
                    style={{
                      marginTop: "70px",
                      minWidth: "25px",
                      paddingTop: "0px",
                      paddingBottom: "0px",
                    }}
                  >
                    <div className="advanced-actions">
                      <b>Other Actions</b>
                    </div>
                    <ListItem disablePadding className="list-item">
                      <ListItemButton className="list-button">
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-text-o"></i>
                        </ListItemIcon>
                        <ListItemText
                          onClick={() => {
                            setCommand({
                              isUpdateMongo: false,
                              isUpdateRedis: false,
                              isUpdateSql: false,
                              createAgentModule: false,
                              signAgentModule: false,
                              clearContentCache: true,
                              createPackageBuild: false,
                              updatePackageBuild: false,
                            });
                          }}
                        >
                          Clear Content Cache
                        </ListItemText>
                      </ListItemButton>
                    </ListItem>
                  </List>
                </Drawer>
              </div>
            </span>
            <span className="outer-cont">
              {command.createPackageBuild || command.updatePackageBuild ? (
                <div className="agent-module">
                  <div style={{padding:"10px"}}>
                    <b>
                    {command.createPackageBuild
                      ? "Create Package Build"
                      : "Create Update Build"}</b>
                  </div>
                  <div className="main-div-agent">
                    {command.createPackageBuild ? (
                      <div> Creates agent package builds for all accounts</div>
                    ) : (
                      <div>Creates agent upgrade builds for all accounts</div>
                    )}
                    <div style={{ marginTop: "48px" }}>
                      Please enter a valid login Id and select the
                      account.Architecture and type fields are optional.If no
                      value is selected,action is initialized for all
                    </div>
                    <br />
                    <br />
                    <form>
                      <div className="account-select">
                        <span
                          style={{
                            minWidth: "13%",
                            position: "absolute",
                            top: "200px",
                          }}
                        >
                          <label>Login Id(*)</label>
                          <br />
                          <br />
                          <br />
                          <br />
                          <label>Select account(*)</label>
                          <br />
                          <br />
                          <br />
                          <br />
                          <label>Select Architecture</label>
                          <br />
                          <br />
                          <br />
                          <br />
                          <label>Select package type</label>
                        </span>
                        <span
                          style={{
                            minWidth: "25%",
                            position: "absolute",
                            top: "197px",
                            left: "195px",
                          }}
                        >
                          {command.createPackageBuild ? (
                            <input
                              style={{
                                border: borderRed
                                  ? "1px solid red"
                                  : "1px solid #C4C4C4",
                              }}
                              className="input-login"
                              type="email"
                              placeholder="enter the login id"
                              value={loginId}
                              required
                              onChange={(e) => {
                                setLoginId(e.target.value),
                                  handleEmailValidation(e);
                              }}
                            />
                          ) : (
                            <input
                              style={{
                                border: "1px solid #C4C4C4",
                              }}
                              className="input-login"
                              type="email"
                              placeholder="enter the login id"
                              value={loginId}
                              onChange={(e) => {
                                setLoginId(e.target.value),
                                  handleEmailValidation(e);
                              }}
                            />
                          )}

                          <br />
                          <br />
                          <br />
                          <Select  MenuProps={{ PaperProps: { style : { height: "20vh"} } }}
                            className="select-menu-ancor"
                            size="small"
                            style={{ width: "100%" }}
                            disabled={!isValid}
                            onClick={() => handleDisabledselect()}
                          >
                            {loginId?.length > 0 &&
                              accountList?.map((account, index) => (
                                <MenuItem
                                  key={account}
                                  value={account}
                                  onClick={() => setAccountName(account)}
                                >
                                  {account}
                                </MenuItem>
                              ))}
                          </Select>
                          <br />
                          <br />
                          <br />
                          <Select MenuProps={{ PaperProps: { style : { height: "20vh"} } }}
                            onClick={() => handleDisabledselect()}
                            className="select-menu-ancor"
                            size="small"
                            style={{ width: "100%" }}
                            autoFocus
                            defaultValue={cpu_architecture[0]}
                          >
                            {cpu_architecture?.map((item) => (
                              <MenuItem
                                value={item}
                                onClick={() => setArchitecture(item)}
                              >
                                {item}
                              </MenuItem>
                            ))}
                          </Select>
                          <br />
                          <br />
                          <br />
                          {command.updatePackageBuild ? (
                            <Select  MenuProps={{ PaperProps: { style : { height: "20vh"} } }}
                              onClick={() => handleDisabledselect()}
                              className="select-menu-ancor"
                              size="small"
                              style={{ width: "100%" }}
                              defaultValue={osType[0]}
                            >
                              {osType.map((item) => (
                                <MenuItem
                                  value={item}
                                  onClick={() => setType(item)}
                                >
                                  {item}
                                </MenuItem>
                              ))}
                            </Select>
                          ) : (
                            <Select  MenuProps={{ PaperProps: { style : { height: "20vh"} } }}
                              onClick={() => handleDisabledselect()}
                              className="select-menu-ancor"
                              size="small"
                              style={{ width: "100%" }}
                              defaultValue={osType[0]}
                            >
                              {osType.slice(0, 4).map((item) => (
                                <MenuItem
                                  value={item}
                                  onClick={() => setType(item)}
                                >
                                  {item}
                                </MenuItem>
                              ))}
                            </Select>
                          )}
                        </span>
                      </div>
                      <Button
                        onClick={() => PackageBuild()}
                        style={{
                          backgroundColor: "#23BB2D",
                          color: "white",
                          textTransform: "none",
                          position: "absolute",
                          top: "90%",
                          left: "92%",
                        }}
                      >
                        {command.createPackageBuild ? "Create" : "Update"}
                      </Button>
                    </form>
                  </div>
                </div>
              ) : (
                <div className="inner-div-cont">
                  <div style={{padding:"10px"}}>
                  <b>
                                      {command?.isUpdateMongo ||
                    command.isUpdateRedis ||
                    command.isUpdateSql
                      ? `Update ${name} Password`
                      : command.createAgentModule
                      ? "Create Agent Module"
                      : command.signAgentModule
                      ? "Sign Agent Module"
                      : "Clear Content Cache"}</b>
                  </div>
                  {command.createAgentModule ||
                  command.signAgentModule ||
                  command.clearContentCache ? (
                    <div className="update-form">
                      <div>
                        {command.createAgentModule
                          ? "some description about the command"
                          : command.signAgentModule
                          ? "some description about the command"
                          : "Clearing the cache will clean up the resource directory by removing unwanted files"}
                      </div>

                      <Button
    
                        onClick={() => 
                        AgentActions()
                        }
                        style={{
                          backgroundColor: "#23BB2D",
                          color: "white",
                          textTransform: "none",
                          marginLeft: "376px",
                          marginTop: "35px",
                          cursor:"pointer"
                        }}
                      >
                        {command.createAgentModule
                          ? "Create"
                          : command.signAgentModule
                          ? "Sign"
                          : "Clear"}
                      </Button>
                    </div>
                  ) : (
                    <form className="update-form">
                      <label className="label"><b>New Password *</b></label>
                      <br />

                      <div
                        className="password-ancor"
                      >
                        <input
                          className="input-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="enter your password"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                        />
                        {showPassword ? (
                          <i
                            class="fa fa-eye"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowPassword(false)}
                          ></i>
                        ) : (
                          <i
                            class="fa fa-eye-slash"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowPassword(true)}
                          ></i>
                        )}
                      </div>
                      <br />

                      <label className="label"><b>Confirm Password *</b></label>
                      <br />

                      <div
                         className="password-ancor"
                      >
                        <input
                          className="input-password"
                          type={showConfirmPassword ? "text" : "password"}
                          placeholder="confirm password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                        />
                        {showConfirmPassword ? (
                          <i
                            class="fa fa-eye"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowConfirmPassword(false)}
                          ></i>
                        ) : (
                          <i
                            class="fa fa-eye-slash"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowConfirmPassword(true)}
                          ></i>
                        )}
                      </div>
                      <br />
                      <br />
                      <br/>
                      <br/>
                     
                        <Button
                          style={{
                            backgroundColor: "#23BB2D",
                            color: "white",
                            textTransform: "none",
                            position: "absolute",
                            top: "81%",
                            left: "81%",
                          }}
                          onClick={() => UpdatePassword()}
                        >
                         Update
                        </Button>
                     
                    </form>
                  )}
                </div>
              )}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
export default AncorManagement;
