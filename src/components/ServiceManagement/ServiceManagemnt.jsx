import React, { useEffect, useState } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import "./ServiceManagement.css";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { userActions } from "../../Config/ConfigService";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Button } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";

const drawerWidth = 100;

function ServiceManagemnt() {
  const [command, setCommand] = useState({
    isEncrypt: false,
    isNse: false,
    isPlasma: false,
    isOval: false,
    isRPFeed: false,
    isReset: false,
    isExportSql: false,
  });
  const [methodName, setMethodName] = useState(false);
  const [state, setState] = useState({
    vertical: "top",
    horizontal: "center",
    open: false,
  });
  const { vertical, horizontal, open } = state;
  const [notification, setnotification] = useState("");
  const [success, setSuccess] = useState(false);
  const [data, setData] = useState("");
  const [encryptedData, setEncryptedData] = useState("");
  const [isEncryption, setIsEncryption] = useState(false);
  const [copy, setCopy] = useState(false);
  const [showPassword, setshowPassword] = useState(false);
  let count = 0;
  const [manualTrigger, setManualTrigger] = useState(count);
  const [pId, setPID] = useState("");
  const [type, setType] = useState("viser");
  const [restart, setRestart] = useState(false);

  const handleNotificationOpen = (newState) => () => {
    setState({ ...newState, open: true });
  };

  const handleNotificationClose = (event, reason) => {
    console.log(event, reason);
    if (reason === "clickaway") {
      return;
    }
    setState({ ...state, open: false });
    setIsEncryption(false);
    setSuccess(false);
    setData("");
  };

  const FetchData = async () => {
    let request;
    localStorage.setItem(
      "setAuth",
      "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakU1TWpRNU1EVTJNREFzSW1wMGFTSTZJbk53TVdwMWR6aDFZMlpwTW5WcVlTSXNJbWx6Y3lJNklqUXpORGRsWkdJM0xURTRNRFV0TkRkbU9TMWlOMkl3TFRsbVlqTXhaVGd5TnpNeE5TSjkubTNmQUV4Y2Y2Sm9td3VRaFlJZnlEWktVeVNaR0NfS28yY2JRRTdCd2xTQ3dzaDZ3cThFTERTcEdIVENfRFZUYkpzYXNIbm42bl8yRm5VMG1QdFY0Wmc="
    );
    const auth = localStorage.getItem("setAuth");
    if (methodName === "exportMySQLTables") {
      request = {
        request: {
          method: methodName,
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: data,
                  },
                ],
              },
            ],
          },
        },
      };
    } else if (
      methodName === "resetSession" &&
      type?.length > 0 &&
      data?.length > 0
    ) {
      request = {
        request: {
          method: methodName,
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: data,
                  },
                  {
                    key: "type",
                    value: type,
                  },
                ],
              },
            ],
          },
        },
      };
    } else if (methodName === "encryptData" && data?.length > 0) {
      request = {
        request: {
          method: methodName,
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "data",
                    value: data,
                  },
                ],
              },
            ],
          },
        },
      };
    } else {
      request = {
        request: {
          method: methodName,
        },
      };
    }
    const result = await userActions(request, auth);
    if (result) {
      const responseData = result?.data?.response?.results?.result;
      responseData?.forEach((item) => {
        if (item.status === "success") {
          if (methodName === "encryptData") {
            setSuccess(false);
            setIsEncryption(true);
          } else {
            setIsEncryption(false);
            setSuccess(true);
          }
          setnotification(item.reason);
        } else if (item.status === "fail") {
          setSuccess(false);
          setIsEncryption(false);
          setnotification(item.reason);
        }
      });
      handleNotificationOpen({
        vertical: "top",
        horizontal: "right",
        open: true,
      })();
    }
  };
  const handleCopyClick = () => {
    navigator.clipboard.writeText(notification);
    setCopy(true);
  };

  const getTomcatStatus = async () => {
    let request;
    localStorage.setItem(
      "setAuth",
      "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakU1TWpRNU1EVTJNREFzSW1wMGFTSTZJbk53TVdwMWR6aDFZMlpwTW5WcVlTSXNJbWx6Y3lJNklqUXpORGRsWkdJM0xURTRNRFV0TkRkbU9TMWlOMkl3TFRsbVlqTXhaVGd5TnpNeE5TSjkubTNmQUV4Y2Y2Sm9td3VRaFlJZnlEWktVeVNaR0NfS28yY2JRRTdCd2xTQ3dzaDZ3cThFTERTcEdIVENfRFZUYkpzYXNIbm42bl8yRm5VMG1QdFY0Wmc="
    );
    const auth = localStorage.getItem("setAuth");
    request = {
      request: {
        method: "getTomcatStatus",
      },
    };
    const result = await userActions(request, auth);
    if (result) {
      const responseData = result?.data?.response?.results?.result;
      responseData?.forEach((item) => {
        if (item.status === "success") {
          const id = item.reason.split(":");
          setPID(id[1]);
        } else if (item.status === "fail") {
          setPID("");
        }
      });
    }
  };

  useEffect(() => {
    // if(!command && !restart){
    getTomcatStatus();
    const intervalId = setInterval(() => {
      getTomcatStatus();
    }, 30000);
    return () => clearInterval(intervalId);
    // }
  }, []);

  useEffect(() => {
    if (methodName) {
      FetchData();
    }
  }, [methodName, manualTrigger]);

  useEffect(() => {
    if (isEncryption) {
      setState({ ...state, open: false });
    }
  }, [isEncryption]);

  console.log(command.isPlasma, "res");
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <Header />
      <Sidebar />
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
                  className="drawer"
                  sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                      width: 200,
                      boxSizing: "border-box",
                      position: "absolute",
                      height: "69vh",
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
                      <b>Actions</b>
                    </div>
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: true,
                            isNse: false,
                            isOval: false,
                            isPlasma: false,
                            isReset: false,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-key"></i>
                        </ListItemIcon>
                        <ListItemText>Encrypt Data</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    {/* <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: true,
                            isEncrypt: false,
                            isNse: false,
                            isOval: false,
                            isPlasma: false,
                            isReset: false,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon>
                          <i className="fa fa-table"></i>
                        </ListItemIcon>
                        <ListItemText>Export My SQL</ListItemText>
                      </ListItemButton>
                    </ListItem> */}
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: false,
                            isNse: false,
                            isOval: false,
                            isPlasma: false,
                            isReset: true,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-repeat"></i>
                        </ListItemIcon>
                        <ListItemText>Reset Session</ListItemText>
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
                      <b>Advanced Actions</b>
                    </div>
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: false,
                            isNse: false,
                            isOval: false,
                            isPlasma: true,
                            isReset: false,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-powerpoint-o"></i>
                        </ListItemIcon>
                        <ListItemText>Release Plasma</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: false,
                            isNse: true,
                            isOval: false,
                            isPlasma: false,
                            isReset: false,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-code-o"></i>
                        </ListItemIcon>
                        <ListItemText>Release NSE</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: false,
                            isNse: false,
                            isOval: false,
                            isPlasma: false,
                            isReset: false,
                            isRPFeed: true,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-text-o"></i>
                        </ListItemIcon>
                        <ListItemText>Release RP Feed</ListItemText>
                      </ListItemButton>
                    </ListItem>
                    <ListItem
                      disablePadding
                      style={{
                        borderBottom: "1px solid rgb(169,169,169)",
                        backgroundColor: "#F9F9F9",
                        width: "100%",
                      }}
                    >
                      <ListItemButton
                        onClick={() => {
                          setCommand({
                            isExportSql: false,
                            isEncrypt: false,
                            isNse: false,
                            isOval: true,
                            isPlasma: false,
                            isReset: false,
                            isRPFeed: false,
                          });
                          setData("");
                        }}
                      >
                        <ListItemIcon style={{ minWidth: "25px" }}>
                          <i className="fa fa-file-image-o"></i>
                        </ListItemIcon>
                        <ListItemText>Release Oval</ListItemText>
                      </ListItemButton>
                    </ListItem>
                  </List>
                </Drawer>
              </div>
            </span>
            <span style={{ width: "79%", position: "relative" }}>
              <div className="outer-area">
                {/* {!command &&(
                  <div style={{
                    display: "flex",
                    columnGap: "20px",
                    width: "100%",
                    position:"absolute",
                    top:"-178px",color:"blac"}}>Select one of these actions to execute
                    </div>
                )} */}
                {command.isEncrypt && (
                  <div
                    style={{
                      display: "flex",
                      columnGap: "11px",
                      width: "100%",
                    }}
                  >
                    <input
                      className="encrypt-input"
                      type="text"
                      placeholder="enter the text to encrypt"
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    />

                    <Button
                      className="btn-encrypt"
                      title="encrypt"
                      onClick={() => {
                        setMethodName("encryptData");
                        setManualTrigger((count) => count + 1);
                      }}
                    >
                      {!showPassword ? (
                        <i
                          class="fa fa-eye-slash"
                          style={{
                            fontSize: "25px",
                            color: "white",
                            cursor: "pointer",
                          }}
                          onClick={() => setshowPassword(true)}
                        ></i>
                      ) : (
                        <i
                          class="fa fa-eye"
                          style={{ cursor: "pointer",color: "white",  fontSize: "25px", }}
                          onClick={() => setshowPassword(false)}
                        ></i>
                      )}
                    </Button>
                    {command.isEncrypt && isEncryption && showPassword&& (
                      <div className="result-data">
                        <div
                          style={{
                            position: "relative",
                            padding: "8px",
                            display: "flex",
                            justifyContent: "flex-end",
                          }}
                        >
                         
                          <span
                            className="text-area"
                            style={{ overflow: "auto", width: "89%" }}
                          >
                            {notification}
                          </span>
                          
                          <span
                            style={{
                              display: "flex",
                              columnGap: "10px",
                              justifyContent: "flex-end",
                            }}
                          >
                            <i
                              class="fa fa-clone"
                              onClick={handleCopyClick}
                              style={{
                                fontSize: "20px",
                                color: "rgb(60,141,188)",
                                cursor: "pointer",
                              }}
                              title={copy ? "copied" : "copy"}
                            ></i>
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                {command.isExportSql ? (
                  <div
                    style={{
                      display: "flex",
                      columnGap: "20px",
                      width: "100%",
                      position: "absolute",
                      top: "-178px",
                    }}
                  >
                    <input
                      className="encrypt-input"
                      type="text"
                      placeholder="enter your Email Id"
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    ></input>

                    <Button
                      className="btn"
                      onClick={() => {
                        setMethodName("exportMySQLTables");
                        setManualTrigger((count) => count + 1);
                      }}
                    >
                      Export
                    </Button>
                  </div>
                ) : (
                  <>
                    {(command.isPlasma ||
                      command.isRPFeed ||
                      command.isOval ||
                      command.isNse) && (
                      <>
                        <div
                          className="drop_area"
                          // onDragOver={handleDragOver}
                          // onDrop={handleDrop}
                          // style={{ backgroundImage: `url(${code})` }}
                        >
                          {/* <div className="upperLayerOfDrop">
                      <div className="lowerLayerOfDrop">
                        <div className="iconTextContainer">
                          <div className="uploadIcon">
                            <input
                              type="file"
                              accept=".yaml,.yml"
                              //   onChange={handleFileUpload}
                              id="file"
                            />
                            <label for="file" class="btn-1">
                              <div style={{ padding: "15px" }}>
                                Drag and drop files here
                              </div>
                              <i
                                class="fa fa-upload"
                                style={{ fontSize: "30px" }}
                              ></i>
                            </label>
                          </div>
                          <div className="dropUseCaseTitle">
                            {/* {commonConfig.editor.Drop} */}
                          {/* </div> */}
                          {/* </div> */}
                          {/* </div> */}
                          {/* </div> * */}
                          Content about Plasma.......................
                        </div>
                        <Button
                          className="btn-release"
                          onClick={() => {
                            setMethodName("releasePlasma");
                            setManualTrigger((count) => count + 1);
                          }}
                        >
                          Release
                        </Button>
                      </>
                    )}
                  </>
                )}
                {command.isReset && (
                  <div
                    style={{
                      display: "flex",
                      columnGap: "20px",
                      width: "100%",
                      position: "absolute",
                      top: "-178px",
                    }}
                  >
                    <input
                      className="reset-input"
                      type="text"
                      placeholder="enter your Email Id"
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    ></input>
                    <label
                      style={{
                        top: "65px",
                        left: "40px",
                        position: "absolute",
                        fontSize: "14px",
                      }}
                    >
                      Select the type
                    </label>
                    <select
                      className="select-type"
                      onChange={(e) => setType(e.target.value)}
                    >
                      <option>viser</option>
                      <option>webservice</option>
                    </select>
                    <Button
                      className="btn-reset"
                      onClick={() => {
                        setMethodName("resetSession");
                        setManualTrigger((count) => count + 1);
                      }}
                    >
                      Reset
                    </Button>
                  </div>
                )}
              </div>
            </span>
          </span>
          <span style={{ width: "30%" }}>
            <div className="status">
              <div style={{ display: "flex", columnGap: "10px" }}>
                <span>
                  <div style={{ padding: "20px", paddingLeft: "15px" }}>
                    <div>
                      <b>Tomcat Status</b>
                    </div>
                    <div style={{ paddingTop: "20px" }}>
                      PID:
                      <span style={{ color: "#23BB2D" }}>
                        <b>{pId?.length > 0 && pId}</b>
                      </span>
                    </div>
                  </div>
                </span>
                <span>
                  <div
                    style={{ paddingTop: "13px" }}
                    onClick={() => setMethodName("restartTomcat")}
                  >
                    {
                      <i
                        class="fa fa-refresh"
                        style={{
                          fontSize: "30px",
                          color: "#23BB2D",
                          cursor: "pointer",
                        }}
                      ></i>
                    }
                  </div>
                </span>
              </div>
            </div>
            <div
              style={{
                width: "100%",
                border: "1px solid grey",
                marginTop: "20px",
                borderRadius: "2px",
                height: "54.5vh",
                position: "relative",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: "15px",
                  left: "15px",
                  fontSize: "18px",
                }}
              >
                <b>Recent Activity</b>
              </div>
              <div></div>
            </div>
          </span>
        </div>
      </div>
      {notification?.length > 0 && !isEncryption && (
        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={open}
          onClose={(event, reason) => handleNotificationClose(event, reason)}
          key={vertical + horizontal}
          autoHideDuration={5000}
        >
          {success ? (
            <Alert
              onClose={(event, reason) =>
                handleNotificationClose(event, reason)
              }
              severity="success"
              variant="filled"
              sx={{ width: "100%" }}
            >
              {notification}
            </Alert>
          ) : (
            <Alert
              onClose={(event, reason) =>
                handleNotificationClose(event, reason)
              }
              severity="error"
              variant="filled"
              sx={{ width: "100%" }}
            >
              {notification}
            </Alert>
          )}
        </Snackbar>
      )}
    </div>
  );
}
export default ServiceManagemnt;
