import React, { useEffect, useState } from "react";
import {
  FormControl,
  InputLabel,
  Input,
  FormHelperText,
  Select,
  Option,
  MenuItem,
  Menu,
  Tooltip,
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import CircleIcon from "@mui/icons-material/Circle";
import DoneIcon from "@mui/icons-material/Done";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import SyncIcon from "@mui/icons-material/Sync";
import CloudQueueIcon from "@mui/icons-material/CloudQueue";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import Backdrop from "@mui/material/Backdrop";
import PowerSettingsNewIcon from "@mui/icons-material/PowerSettingsNew";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { recentActivity } from "../../../Config/ConfigService";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Button } from "@mui/material";
import UpgradeIcon from "@mui/icons-material/Upgrade";
import CircularProgress from "@mui/material/CircularProgress";
import KeyIcon from "@mui/icons-material/Key";
import "./AncorManagementInHouse.css";
import Sync from "./Sync/Sync";
import Backup from "./Backup/Backup";
import Cloud from "./Cloud/Cloud";
import AncorConfiguration from "./AncorConfiguration/AncorConfiguration";

const drawerWidth = 200;

function AncorManagementInHouse({ fetchData, setMessage, setFlag }) {
  const [command, setCommand] = useState({
    isUpdateMongo: false,
    isUpdateRedis: false,
    isSync: false,
    isBackup: false,
    isCloud: false,
    isAncor: false,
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
  const [passwordValid, setPasswordValid] = useState({
    digit: false,
    specialChar: false,
    lowerCase: false,
    upperCase: false,
    minChar: false,
    isValid: false,
  });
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
    osType = type?.length === 0 ? typeCopy : type;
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

  const AgentActions = async () => {
    apiResponse = false;
    methodName = command.signAgentModule
      ? "signAgentModules"
      : command.clearContentCache
      ? "clearContentCache"
      : command.createAgentModule
      ? "createAgentModules"
      : "";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
  };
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
  const handlePasswordChange = (event) => {
    const hasDigit = /\d/.test(event.target.value);
    console.log(hasLowercase, "digit");
    const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':",./<>?|\\ ]/.test(
      event.target.value
    );
    const hasLowercase = /[a-z]/.test(event.target.value);
    console.log(hasLowercase, "digit");
    const hasUppercase = /[A-Z]/.test(event.target.value);

    if (event.target.value.length >= 8) {
      setPasswordValid((prevState) => ({
        ...prevState,
        minChar: true,
      }));
    }
    if (hasDigit) {
      setPasswordValid((prevState) => ({
        ...prevState,
        digit: true,
      }));
    }
    if (hasSpecialChar) {
      setPasswordValid((prevState) => ({
        ...prevState,
        specialChar: true,
      }));
    }
    if (hasLowercase) {
      setPasswordValid((prevState) => ({
        ...prevState,
        lowerCase: true,
      }));
    }
    if (hasUppercase) {
      setPasswordValid((prevState) => ({
        ...prevState,
        upperCase: true,
      }));
    }
    if (password.length >= 8 && password.length <= 100 && passwordValid) {
      setPasswordValid((prevState) => ({
        ...prevState,
        isValid: true,
      }));
    } else {
      setPasswordValid((prevState) => ({
        ...prevState,
        isValid: false,
      }));
    }
    if (!hasDigit) {
      setPasswordValid((prevState) => ({
        ...prevState,
        digit: false,
      }));
    }
    if (!hasLowercase) {
      setPasswordValid((prevState) => ({
        ...prevState,
        lowerCase: false,
      }));
    }
    if (!hasUppercase) {
      setPasswordValid((prevState) => ({
        ...prevState,
        upperCase: false,
      }));
    }
    if (!hasSpecialChar) {
      setPasswordValid((prevState) => ({
        ...prevState,
        specialChar: false,
      }));
    }
    if (event.target.value.length < 8) {
      setPasswordValid((prevState) => ({
        ...prevState,
        minChar: false,
      }));
    }
  };

  useEffect(() => {
    const getStatus = async () => {
      if (updateSuccess) {
        let auth = "/AnchorWebService/healthcheck";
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
    <div className="container">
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

      <div className="new-user">
        <div style={{ color: "#6F6F6F" }}>
          <div style={{ fontWeight: 700, fontSize: "24px" }}>
            Ancor Management
          </div>
          <div style={{ fontSize: "14px", paddingTop: "3px" }}>
            Manage your passwords and agent installations
          </div>
        </div>
      </div>
      <div className="outer-services-cont">
        <div className="header-div-main">
          <Tooltip title="Activate Ancor Server">
            <PowerSettingsNewIcon className="icon-topbar" />
          </Tooltip>
          <Tooltip title=" Ancor Configuration">
            <SettingsIcon
              className="icon-topbar"
              onClick={() =>
                setCommand({
                  isUpdateMongo: false,
                  isUpdateRedis: false,
                  isSync: false,
                  isBackup: false,
                  isCloud: false,
                  isAncor: true,
                  createAgentModule: false,
                  signAgentModule: false,
                  clearContentCache: false,
                  createPackageBuild: false,
                  updatePackageBuild: false,
                })
              }
            />
          </Tooltip>
          <Tooltip title="Help">
            <HelpOutlineIcon
              className="icon-topbar"
              style={{ paddingRight: "5px" }}
            />
          </Tooltip>
        </div>
        <div className="inner-service-cont">
          <div style={{ width: "15%" }}>
            <Drawer
              sx={{
                width: drawerWidth,
                flexShrink: 0,
                "& .MuiDrawer-paper": {
                  width: drawerWidth,
                  boxSizing: "border-box",
                  height: "100%",
                  zIndex: 0,
                  position: "static",
                  minHeight: "2vh",
                  maxHeight: "100%",
                  overflow: "auto",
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
                  <b>Data Management</b>
                </div>
                <ListItem
                  disablePadding
                  className="list-item"
                  onClick={() => {
                    setCommand({
                      isUpdateMongo: false,
                      isUpdateRedis: false,
                      isSync: true,
                      isCloud: false,
                      isBackup: false,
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
                      <SyncIcon style={{ fontSize: "20px" }} />
                    </ListItemIcon>
                    <ListItemText >Sync</ListItemText>
                  </ListItemButton>
                </ListItem>

                <ListItem
                  disablePadding
                  className="list-item"
                  onClick={() => {
                    setCommand({
                      isUpdateMongo: false,
                      isUpdateRedis: false,
                      isSync: false,
                      isBackup: true,
                      isCloud: false,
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
                      <SettingsBackupRestoreIcon style={{ fontSize: "20px" }} />
                    </ListItemIcon>
                    <ListItemText>Backup & Restore</ListItemText>
                  </ListItemButton>
                </ListItem>

                <ListItem
                  disablePadding
                  className="list-item"
                  onClick={() => {
                    setCommand({
                      isUpdateMongo: false,
                      isUpdateRedis: false,
                      isSync: false,
                      isBackup: false,
                      isCloud: true,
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
                      <CloudQueueIcon style={{ fontSize: "20px" }} />
                    </ListItemIcon>
                    <ListItemText>Cloud Storage</ListItemText>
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
                  <b>Reset Passwords</b>
                </div>
                <ListItem
                  disablePadding
                  className="list-item"
                  onClick={() => {
                    setCommand({
                      isUpdateMongo: true,
                      isUpdateRedis: false,
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
                      <SyncIcon style={{ fontSize: "20px" }} />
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
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
                      <SettingsBackupRestoreIcon style={{ fontSize: "20px" }} />
                    </ListItemIcon>
                    <ListItemText>Redis Password</ListItemText>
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
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
                      isSync: false,
                      isBackup: false,
                      isCloud: false,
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
            </Drawer>
          </div>
          <div style={{ width: "93%" }}>
            {command.isAncor && (
              <div className="agent-module" style={{ width: "98%" }}>
                <AncorConfiguration />
              </div>
            )}
            {command.isBackup && (
              <div className="agent-module" style={{ width: "98%" }}>
                <Backup />
              </div>
            )}
            {command.isCloud && (
              <div className="agent-module" style={{ width: "98%" }}>
                <Cloud />
              </div>
            )}
            {command.isSync ? (
              <div className="agent-module" style={{ width: "98%" }}>
                <Sync />
              </div>
            ) : (
              <>
                {command.createPackageBuild || command.updatePackageBuild ? (
                  <div className="agent-module">
                    <div
                      style={{
                        padding: "10px",
                        color: "#736A6A",
                        fontSize: "20px",
                        paddingLeft: "22px",
                      }}
                    >
                      <b>
                        {command.createPackageBuild
                          ? "Create Package Build"
                          : "Create Update Build"}
                      </b>
                    </div>
                    <div style={{ paddingLeft: "22px" }}>
                      <div
                        style={{
                          paddingTop: "20px",
                          display: "flex",
                          columnGap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <CircleIcon style={{ fontSize: "10px" }} />
                        <div>
                          Please enter a valid login Id and select the account.
                        </div>
                      </div>
                      <div
                        style={{
                          paddingTop: "10px",
                          display: "flex",
                          columnGap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <CircleIcon style={{ fontSize: "10px" }} />
                        <div>Architecture and type fields are optional.</div>
                      </div>
                      <div
                        style={{
                          paddingTop: "10px",
                          display: "flex",
                          columnGap: "10px",
                          alignItems: "center",
                        }}
                      >
                        <CircleIcon style={{ fontSize: "10px" }} />
                        <div>
                          If no value is selected,action is initialized for all.
                        </div>
                      </div>
                    </div>

                    <form>
                      <div
                        className="account-select"
                        style={{ paddingLeft: "22px", paddingTop: "49px" }}
                      >
                        <span>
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
                        <span style={{ width: "26%" }}>
                          {command.createPackageBuild ? (
                            <input
                              style={{
                                border: borderRed
                                  ? "1px solid red"
                                  : "1px solid #C4C4C4",
                                width: "93.8%",
                              }}
                              className="input-login"
                              type="email"
                              placeholder="Enter the Login Id"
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
                                width: "93.8%",
                              }}
                              className="input-login"
                              type="email"
                              placeholder="Enter the Login Id"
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
                          <Select
                            MenuProps={{
                              PaperProps: { style: { height: "20vh" } },
                            }}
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
                          <Select
                            MenuProps={{
                              PaperProps: { style: { height: "20vh" } },
                            }}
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
                            <Select
                              MenuProps={{
                                PaperProps: { style: { height: "20vh" } },
                              }}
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
                            <Select
                              MenuProps={{
                                PaperProps: { style: { height: "20vh" } },
                              }}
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
                      <div style={{ paddingTop: "20px", paddingLeft: "178px" }}>
                        <Button
                          onClick={() => PackageBuild()}
                          style={{
                            backgroundColor: "#3C8DBC",
                            color: "white",
                            textTransform: "none",
                            fontSize: "16px",
                            width: "30%",
                          }}
                        >
                          {command.createPackageBuild
                            ? "Create Build"
                            : "Update Build"}
                        </Button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <>
                    {/* {(command.isUpdateMongo ||
                    command.isUpdateRedis ||
                    command.createAgentModule ||
                    command.signAgentModule) && (
                    <div className="agent-module">
                      <div style={{ padding: "10px" }}>
                        <b>
                          {command?.isUpdateMongo ||
                          command.isUpdateRedis ||
                          command.isSync
                            ? `Update ${name} Password`
                            : command.createAgentModule
                            ? "Create Agent Module"
                            : command.signAgentModule
                            ? "Sign Agent Module"
                            : "Clear Content Cache"}
                        </b>
                      </div>
                    </div>
                  )} */}
                    {!command.isBackup &&
                      !command.isCloud &&
                      !command.isAncor && (
                        <div>
                          <div
                            style={{
                              padding: "10px",
                              paddingLeft: "28px",
                              fontSize: "20px",
                              color: "#736A6A",
                              paddingBottom: command.isUpdateMongo
                                ? "49px"
                                : command.isUpdateRedis
                                ? "49px"
                                : "113px",
                            }}
                          >
                            <b>
                              {command?.isUpdateMongo || command.isUpdateRedis
                                ? `Update ${name} Password`
                                : command.createAgentModule
                                ? "Create Agent Module"
                                : command.signAgentModule
                                ? "Sign Agent Module"
                                : command.clearContentCache
                                ? "Clear Content Cache"
                                : ""}
                            </b>
                          </div>
                          {command.createAgentModule ||
                          command.signAgentModule ||
                          command.clearContentCache ? (
                            <div className="update-form">
                              <div style={{ paddingBottom: "85px" }}>
                                {command.createAgentModule
                                  ? "some description about the command"
                                  : command.signAgentModule
                                  ? "some description about the command"
                                  : "Clearing the cache will clean up the resource directory by removing unwanted files"}
                              </div>
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "flex-end",
                                }}
                              >
                                <Button
                                  onClick={() => AgentActions()}
                                  style={{
                                    backgroundColor: "#3C8DBC",
                                    color: "white",
                                    textTransform: "none",

                                    cursor: "pointer",
                                  }}
                                >
                                  {command.createAgentModule
                                    ? "Create"
                                    : command.signAgentModule
                                    ? "Sign"
                                    : "Clear"}
                                </Button>
                              </div>
                            </div>
                          ) : (
                            <>
                              {(command.isUpdateMongo ||
                                command.isUpdateRedis ||
                                command.isSync) && (
                                <div
                                  style={{ display: "flex", columnGap: "10px" }}
                                >
                                  <span style={{ width: "51%" }}>
                                    <form
                                      className="update-form"
                                      style={{
                                        width: command.isUpdateMongo
                                          ? "80%"
                                          : command.isUpdateRedis
                                          ? "80%"
                                          : "35%",
                                      }}
                                    >
                                      <label className="label">
                                        <b>New Password *</b>
                                      </label>

                                      <div className="password-ancor">
                                        <input
                                          className="input-password"
                                          type={
                                            showPassword ? "text" : "password"
                                          }
                                          placeholder="Enter your password"
                                          value={password}
                                          onChange={(e) => {
                                            setPassword(e.target.value),
                                              handlePasswordChange(e);
                                          }}
                                        />
                                        {showPassword ? (
                                          <i
                                            class="fa fa-eye"
                                            style={{ cursor: "pointer" }}
                                            onClick={() =>
                                              setShowPassword(false)
                                            }
                                          ></i>
                                        ) : (
                                          <i
                                            class="fa fa-eye-slash"
                                            style={{ cursor: "pointer" }}
                                            onClick={() =>
                                              setShowPassword(true)
                                            }
                                          ></i>
                                        )}
                                      </div>
                                      <br />
                                      <br />

                                      <label className="label">
                                        <b>Confirm Password *</b>
                                      </label>

                                      <div className="password-ancor">
                                        <input
                                          className="input-password"
                                          type={
                                            showConfirmPassword
                                              ? "text"
                                              : "password"
                                          }
                                          placeholder="Confirm password"
                                          value={confirmPassword}
                                          onChange={(e) =>
                                            setConfirmPassword(e.target.value)
                                          }
                                        />
                                        {showConfirmPassword ? (
                                          <i
                                            class="fa fa-eye"
                                            style={{ cursor: "pointer" }}
                                            onClick={() =>
                                              setShowConfirmPassword(false)
                                            }
                                          ></i>
                                        ) : (
                                          <i
                                            class="fa fa-eye-slash"
                                            style={{ cursor: "pointer" }}
                                            onClick={() =>
                                              setShowConfirmPassword(true)
                                            }
                                          ></i>
                                        )}
                                      </div>
                                      <div
                                        style={{
                                          paddingTop: "35px",
                                          display: "flex",
                                          justifyContent: "flex-end",
                                        }}
                                      >
                                        <Button
                                          onClick={() => UpdatePassword()}
                                          style={{
                                            backgroundColor: "#3C8DBC",
                                            borderRadius: "4px",
                                            color: "white",
                                            textTransform: "none",
                                          }}
                                        >
                                          Update
                                        </Button>
                                      </div>
                                    </form>
                                  </span>

                                  <span style={{ paddingBottom: "4px" }}>
                                    <div
                                      style={{
                                        fontSize: "19px",
                                        marginBottom: "15px",
                                        paddingLeft: "29px",
                                      }}
                                    >
                                      <b>Password must have:</b>
                                    </div>

                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "center",
                                        color: passwordValid.minChar
                                          ? "rgb(35, 187, 45)"
                                          : "black",
                                        fontSize: "14px",
                                      }}
                                    >
                                      <DoneIcon
                                        style={{
                                          color: passwordValid.minChar
                                            ? "rgb(35, 187, 45)"
                                            : "white",
                                        }}
                                      />
                                      <span> At least 8 charecters</span>
                                    </div>
                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        color: passwordValid.digit
                                          ? "rgb(35, 187, 45)"
                                          : "black",
                                        fontSize: "14px",
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "center",
                                      }}
                                    >
                                      <DoneIcon
                                        style={{
                                          color: passwordValid.digit
                                            ? "rgb(35, 187, 45)"
                                            : "white",
                                        }}
                                      />

                                      <span>At least 1 digit(0-9)</span>
                                    </div>
                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        color: passwordValid.specialChar
                                          ? "rgb(35, 187, 45)"
                                          : "black",
                                        fontSize: "14px",
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "center",
                                      }}
                                    >
                                      <DoneIcon
                                        style={{
                                          color: passwordValid.specialChar
                                            ? "rgb(35, 187, 45)"
                                            : "white",
                                        }}
                                      />
                                      <span> At least 1 special character</span>
                                    </div>
                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        color: passwordValid.lowerCase
                                          ? "rgb(35, 187, 45)"
                                          : "black",
                                        fontSize: "14px",
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "center",
                                      }}
                                    >
                                      <DoneIcon
                                        style={{
                                          color: passwordValid.lowerCase
                                            ? "rgb(35, 187, 45)"
                                            : "white",
                                        }}
                                      />
                                      <span>
                                        {" "}
                                        At least 1 lower-case character(a-z)
                                      </span>
                                    </div>
                                    <div
                                      style={{
                                        marginBottom: "10px",
                                        color: passwordValid.upperCase
                                          ? "rgb(35, 187, 45)"
                                          : "black",
                                        fontSize: "14px",
                                        display: "flex",
                                        columnGap: "5px",
                                        alignItems: "center",
                                      }}
                                    >
                                      <DoneIcon
                                        style={{
                                          color: passwordValid.upperCase
                                            ? "rgb(35, 187, 45)"
                                            : "white",
                                        }}
                                      />
                                      <span>
                                        {" "}
                                        At least 1 upper-case character(A-Z)
                                      </span>
                                    </div>
                                    {passwordValid.isValid && (
                                      <div
                                        style={{
                                          color: "rgb(35, 187, 45)",
                                          paddingLeft: "30px",
                                        }}
                                      >
                                        <b>Valid Password !..</b>
                                      </div>
                                    )}
                                  </span>
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default AncorManagementInHouse;
