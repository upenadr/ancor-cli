import React, { useEffect, useState } from "react";
import "./ServiceManagement.css";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import {
  userActions,
  recentActivity,
  getSession,
} from "../../../Config/ConfigService";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import { Button, CircularProgress } from "@mui/material";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import Chip from "@mui/material/Chip";
import TaskAltIcon from "@mui/icons-material/TaskAlt";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
} from "@mui/material";
import axios from "axios";

const drawerWidth = 100;

function ServiceManagement() {
  const [command, setCommand] = useState({
    isEncrypt: true,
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
  const [date, setDate] = useState([]);
  const [time, setTime] = useState([]);
  const [loader, setLoader] = useState(false);
  let elapsed_time, unit;

  // axios.interceptors.request.use(
  //   (config) => {
  //     const token = new URLSearchParams(
  //       new URL(window.location.href).search
  //     ).get("con-badge");

  //     if (token) {
  //       config.headers["con-badge"] = token.replaceAll(" ", "+");
  //       return config;
  //     } else
  //       window.location.replace(
  //         `${
  //           window.REACT_APP_DEVELOPMENT_SANER
  //         }index.jsp?errorMessage=User%20logged%20out.${getRedirectURL()}`
  //       );
  //   },
  //   (error) => {
  //     window.location.replace(
  //       `${
  //         window.REACT_APP_DEVELOPMENT_SANER
  //       }index.jsp?errorMessage=User%20logged%20out.${getRedirectURL()}`
  //     );
  //   }
  // );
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
    const auth = await getSession("getSession");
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
    const auth = await getSession("getSession");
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
  const getRecentActivity = async () => {
    setLoader(true);
    let auth = "/ServerAdminBackend/getStartTime";
    const result = await recentActivity(auth);
    if (result.status === 200) {
      result.data.map((item) => {
        const [dateString, timeString] = item.split(" ");
        const [year, monthString, day] = dateString.split("-");
        const [hours, minutes, seconds, milliseconds] = timeString
          .split(":")
          .map(Number);
        let istHours = hours + 5;
        let istMinutes = minutes + 30;
        let istSeconds = seconds;
        let istMilliseconds = milliseconds;
        let carryOverHours = Math.floor(istHours / 24);
        istHours = istHours % 24;
        let carryOverMinutes = Math.floor(istMinutes / 60);
        istMinutes = istMinutes % 60;

        const monthNames = {
          JAN: "01",
          FEB: "02",
          MAR: "03",
          APR: "04",
          MAY: "05",
          JUN: "06",
          JUL: "07",
          AUG: "08",
          SEP: "09",
          OCT: "10",
          NOV: "11",
          DEC: "12",
        };

        const monthNumber = monthNames[monthString.toUpperCase()] || null;

        if (monthNumber === null) {
          console.error("Invalid month:", monthString);
          return null;
        }
        getElapsedTime(
          `${day}-${monthNumber}-${year}`,
          `${carryOverHours ? carryOverHours + ":" : ""}${istHours
            .toString()
            .padStart(2, "0")}:${istMinutes
            .toString()
            .padStart(2, "0")}:${istSeconds
            .toString()
            .padStart(2, "0")}.${istMilliseconds}`,
          `${year} ${monthString} ${day}`
        );

        // setTime((prev) => [...prev, timeString]);
      });
    }
    setLoader(false);
  };
  const getElapsedTime = (given_date_str, time_string, monthString) => {
    let given_date;
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);
    try {
      given_date = new Date(given_date_str);
      given_date.setUTCHours(0, 0, 0, 0);
    } catch (error) {
      return null;
    }

    const time_diff = today.getTime() - given_date.getTime();
    const seconds = Math.floor(time_diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(months / 12);

    if (years > 0) {
      elapsed_time = "restarted " + years;
      unit = years === 1 ? "year ago" : "years ago";
    } else if (months > 0) {
      elapsed_time = months;
      unit = months === 1 ? "month ago" : "months ago";
    } else if (days > 0) {
      if (days === 1) {
        const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
        if (
          yesterday.getDate() === given_date.getDate() &&
          yesterday.getMonth() === given_date.getMonth() &&
          yesterday.getFullYear() === given_date.getFullYear()
        ) {
          elapsed_time = "yesterday";
          unit = "";
        }
      } else if (days > 1) {
        elapsed_time = days;
        unit = "days ago";
      }
    } else if (days === 0) {
      elapsed_time = "today";
      unit = "";
    } else if (hours > 0) {
      elapsed_time = hours;
      unit = hours === 1 ? "hour ago" : "hours ago";
    } else if (minutes > 0) {
      elapsed_time = minutes;
      unit = minutes === 1 ? "minute ago" : "minutes ago";
    } else {
      elapsed_time = seconds;
      unit = seconds === 1 ? "second ago" : "seconds ago";
    }
    const [hour, min] = time_string.split(":");
    const timeNew = {
      1: "1 AM",
      2: "2 AM",
      3: "3 AM",
      4: "4 AM",
      5: "5 AM",
      6: "6 AM",
      7: "7 AM",
      8: "8 AM",
      9: "9 AM",
      10: "10 AM",
      11: "11 AM",
      12: "12 PM",
      13: "1 PM",
      14: "2 PM",
      15: "3 PM",
      16: "4 PM",
      17: "5 PM",
      18: "6 PM",
      19: "7 PM",
      20: "8 PM",
      21: "9 PM",
      22: "10 PM",
      23: "11 PM",
      24: "12 AM",
    };

    const time_New = timeNew[hour] || null;
    const [hr, val] = time_New.split(" ");
    if (time_New === null) {
      console.error("Invalid hour:", hour);
      return null;
    }

    let objData = {
      date: monthString,
      time: hr + ":" + min + " " + val,
      elapsed_time: elapsed_time,
      unit: unit,
    };

    setDate((prev) => [...prev, objData]);
    // return `${elapsed_time} ${unit}`;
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

  useEffect(() => {
    getRecentActivity();
  }, []);

  console.log(command.isPlasma, "res");
  return (
    <div style={{ width: "100%", position: "relative" }}>
      <div className="title">Service Management</div>

      <div className="description">
        Manage your passwords and agent installations
      </div>
      <div className="serviceContainer">
        <div className="innercontainer">
          <span className="container-span">
            <span>
              <div
                style={{
                  width: "100%",
                  height: "100%",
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
                        className="list-button"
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
                        className="list-button"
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
                        className="list-button"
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
                        className="list-button"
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
                        className="list-button"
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
                        className="list-button"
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
            <span style={{ width: "81%", position: "relative" }}>
              {/* <div className="outer-area"> */}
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
                <div className="main-div-encrypt">
                  <div
                    style={{
                      padding: "10px",
                      borderBottom: "1px solid lightgrey",
                    }}
                  >
                    Encrypt Data
                  </div>
                  <form style={{ width: "97%", padding: "10px" }}>
                    <div className="inner-div-encrypt">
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
                            style={{
                              cursor: "pointer",
                              color: "white",
                              fontSize: "25px",
                            }}
                            onClick={() => setshowPassword(false)}
                          ></i>
                        )}
                      </Button>
                    </div>
                    {command.isEncrypt && isEncryption && showPassword && (
                      <div className="result">
                        <div
                          className="text-area"
                          style={{ overflow: "auto", width: "89%" }}
                        >
                          {notification}
                        </div>

                        <div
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
                        </div>
                      </div>
                    )}
                  </form>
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
                    <div className="reset-div">
                      <div
                        style={{
                          borderBottom: "1px solid lightgrey",
                          width: "96%",
                          padding: "10px",
                        }}
                      >
                        Release{" "}
                        {command.isPlasma
                          ? "Plasma"
                          : command.isRPFeed
                          ? "RPFeed"
                          : command.isOval
                          ? "Oval"
                          : "NSE"}
                      </div>

                      <br />
                      <br />

                      <div style={{ textAlign: "center" }}>
                        {" "}
                        ........Content
                      </div>
                      <br />

                      {/* <Button
                          className="btn-release"
                          onClick={() => {
                            setMethodName("resetSession");
                            setManualTrigger((count) => count + 1);
                          }}
                        >
                          Release
                        </Button> */}
                    </div>
                  )}
                </>
              )}
              {command.isReset && (
                <div className="reset-div">
                  <div
                    style={{
                      borderBottom: "1px solid lightgrey",
                      width: "96%",
                      padding: "10px",
                    }}
                  >
                    Reset Session
                  </div>

                  <form style={{ width: "95%", padding: "20px" }}>
                    <label>Enter the login Id</label>
                    <br />
                    <input
                      style={{
                        padding: "7px",
                        borderRadius: "2px",
                        border: "1px solid lightgrey",
                        width: "93%",
                      }}
                      type="text"
                      placeholder="login Id"
                      value={data}
                      onChange={(e) => setData(e.target.value)}
                    ></input>
                    <br />
                    <br />

                    <div>Session Type</div>
                    <div
                      style={{
                        padding: "7px",
                        border: "1px solid lightgrey",
                        width: "93%",
                      }}
                    >
                      Viser
                    </div>
                    <br />
                    <br />
                    <Button
                      className="btn-reset"
                      onClick={() => {
                        setMethodName("resetSession");
                        setManualTrigger((count) => count + 1);
                      }}
                    >
                      Reset
                    </Button>
                  </form>
                </div>
              )}
              {/* </div> */}
            </span>
          </span>
          <span style={{ width: "36%" }}>
            <div className="status" style={{ height: "15%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  paddingRight: "10px",
                }}
              >
                <span>
                  <div
                    style={{
                      padding: "20px",
                      paddingLeft: "19px",
                      paddingLeft: "15px",
                    }}
                  >
                    <div style={{ fontSize: "18px" }}>
                      <b>Tomcat Status</b>
                    </div>
                    <div style={{ paddingTop: "20px", paddingLeft: "5px" }}>
                      PID:
                      <span style={{ color: "#23BB2D" }}>
                        <b>{pId?.length > 0 && pId}</b>
                      </span>
                    </div>
                  </div>
                </span>
                <span>
                  <div
                    style={{ paddingTop: "17px" }}
                    onClick={() => setMethodName("restartTomcat")}
                  >
                    {
                      <Button
                        className="btn-restart"
                        style={{
                          borderRadius: "2px",
                          backgroundColor: "#DDDDDD",
                        }}
                      >
                        <RestartAltRoundedIcon
                          style={{ fontSize: "23px", color: "black" }}
                        />
                      </Button>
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
                height: "81.5%",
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
                <b>Tomcat Restart Activity</b>
              </div>

              {loader ? (
                <div
                  style={{
                    position: "absolute",
                    left: "150px",
                    top: "150px",
                  }}
                >
                  <CircularProgress />
                </div>
              ) : (
                <>
                  <div className="inner-div-activity">
                    <TableContainer
                      className="table-container-profile"
                      component={Paper}
                    >
                      <Table stickyHeader aria-label="sticky table">
                        <TableBody>
                          {date?.map((item, rowIndex) => (
                            <TableRow
                              key={rowIndex}
                              style={
                                rowIndex % 2
                                  ? { background: "#f4f4f4" }
                                  : { background: "white" }
                              }
                            >
                              <TableCell className="table-cell-profile-head">
                                <div
                                  style={{
                                    display: "flex",
                                    columnGap: "8px",
                                    alignItems: "center",
                                  }}
                                >
                                  <span>
                                    {" "}
                                    <TaskAltIcon
                                      style={{
                                        color: "#23BB2D",
                                        fontSize: "21px",
                                        cursor: "pointer",
                                      }}
                                    />
                                  </span>
                                  <span
                                    style={{
                                      color: "black",
                                      paddingLeft: "5px",
                                    }}
                                  >
                                    On
                                  </span>
                                  <span style={{ color: "rgb(60,141,188)" }}>
                                    <b>{item.date}</b>
                                  </span>
                                  <span style={{ color: "black" }}>at</span>
                                  <span style={{ color: "rgb(60,141,188)" }}>
                                    <b>{item.time}</b>
                                  </span>
                                </div>
                              </TableCell>
                              <TableCell className="table-cell-profile">
                                <Chip
                                  className="chip-profile"
                                  label={`${item.elapsed_time} ${item.unit}`}
                                  style={{
                                    border: "1px solid rgb(60,141,188)",
                                    background: "rgb(247 243 243)",
                                    fontWeight: "bold",
                                    color: "black",
                                  }}
                                  variant="outlined"
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  </div>
                </>
              )}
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
export default ServiceManagement;
