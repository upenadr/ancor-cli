import React, { useEffect, useState } from "react";
import "./ServiceManagementInHouse.css";
import Tabs from "@mui/material/Tabs";
import ShareIcon from "@mui/icons-material/Share";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import ArticleIcon from "@mui/icons-material/Article";
import LanguageIcon from "@mui/icons-material/Language";
import StorageIcon from "@mui/icons-material/Storage";
import ComputerIcon from '@mui/icons-material/Computer';
import Proxy from "./Proxy/Proxy";
import {
  userActions,
  recentActivity,
  getSession,
} from "../../../Config/ConfigService";
import Tooltip from "@mui/material/Tooltip";
import RouterIcon from '@mui/icons-material/Router';
import { Button, CardContent, CircularProgress } from "@mui/material";
import Card from "@mui/material/Card/Card";
import { CardTitle } from "react-bootstrap";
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
} from "@mui/material";
import { styled, alpha } from "@mui/material/styles";
import Routes from "./Routes/Routes";
import IPConfiguration from "./IPConfiguration/IPConfiguration";
import axios from "axios";
import Display from "./Display/Display";
import AutoSetup from "./AutoSetup/AutoSetup";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import EditIcon from "@mui/icons-material/Edit";
import Divider from "@mui/material/Divider";
import ArchiveIcon from "@mui/icons-material/Archive";
import FileCopyIcon from "@mui/icons-material/FileCopy";
import FormatAlignJustifyIcon from '@mui/icons-material/FormatAlignJustify';
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import ResetSession from "./ResetSession/ResetSession";
import EncryptData from "./EncryptData/EncryptData";
import EnhancedEncryptionIcon from '@mui/icons-material/EnhancedEncryption';
import ReplayIcon from '@mui/icons-material/Replay';
import SettingsIcon from '@mui/icons-material/Settings';
import ThreadCount from "./ThreadCount/ThreadCount";
import Installations from "./Installations/Installations";
import HubIcon from '@mui/icons-material/Hub';

const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(({ theme }) => ({
  "& .MuiPaper-root": {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 298,
    color:
      theme.palette.mode === "light"
        ? "rgb(55, 65, 81)"
        : theme.palette.grey[300],
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
    "& .MuiMenu-list": {
      padding: "4px 0",
    },
    "& .MuiMenuItem-root": {
      "& .MuiSvgIcon-root": {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      "&:active": {
        backgroundColor: alpha(
          theme.palette.primary.main,
          theme.palette.action.selectedOpacity
        ),
      },
    },
  },
}));
function ServiceManagementInHouse({fetchData,setMessage,setFlag}) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [command, setCommand] = useState({
    isEncrypt: false,
    isNse: false,
    isPlasma: false,
    isOval: false,
    isRPFeed: false,
    isReset: false,
    isExportSql: false,
  });
  const [loader, setLoader] = useState(false);
  const [networkTabs, setNetworkTabs] = useState({
    isDisplay: true,
    isRoutes: false,
    isIP: false,
    isProxy: false,
  });

  const [menuItems, setMenuItems] = useState({
    autoSetup: true,
    resetSession: false,
    encryptData: false,
    deviceInfo: false,
    threadCount: false,
    installations: false,
    console: false,
  });
  const [network, setNetwork] = useState({
    isNetwork: true,
    isOthers: false,
  });
  const [state, setState] = useState({
    vertical: "top",
    horizontal: "center",
    open: false,
  });
  const [pId, setPID] = useState("");
  const [date, setDate] = useState([]);
  const [selectedValue, setSelectedValue] = useState("one");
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
    console.log(result,"result");
    if (result.status === 200) {
      if(Array.isArray(result.data)){
     
      result.data.forEach((item,index) => {
        console.log(item,)
        const [dateString, timeString] = item.split(" ");
        console.log(dateString,timeString,"ds,ts");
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
    }
    // setLoader(false);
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
    console.log(hour,min,"hr,min")
    const timeNew = {
      "01": "1 AM",
      "02": "2 AM",
      "03": "3 AM",
      "04": "4 AM",
      "05": "5 AM",
      "06": "6 AM",
      "07": "7 AM",
      "08": "8 AM",
      "09": "9 AM",
      "10": "10 AM",
      "11": "11 AM",
      "12": "12 PM",
      "13": "1 PM",
      "14": "2 PM",
      "15": "3 PM",
      "16": "4 PM",
      "17": "5 PM",
      "18": "6 PM",
      "19": "7 PM",
      "20": "8 PM",
      "21": "9 PM",
      "22": "10 PM",
      "23": "11 PM",
      "24": "12 AM",
    };

    const time_New = timeNew[hour] || null;
    console.log(time_New,"time_new");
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
  const handleChange = (event, newValue) => {
    setSelectedValue(newValue);
  };

  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    console.log("cmng inn 1111")
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    console.log("cmng inn 222")
    setAnchorEl(null);
  };

  useEffect(() => {
    getTomcatStatus();
    const intervalId = setInterval(() => {
      getTomcatStatus();
    }, 30000);
    return () => clearInterval(intervalId);
    // }
  }, []);

  useEffect(() => {
    getRecentActivity();
  }, []);

  return (
    <div className="container">
      <div className="new-user">
        <div style={{ color: "#6F6F6F" }}>
          <div style={{ fontWeight: 700, fontSize: "24px" }}>
            Service Management
          </div>
          <div style={{ fontSize: "14px", paddingTop: "3px" }}>
            Manage your passwords and agent installations
          </div>
        </div>
      </div>
      <div className="outer-div-main">
        <div className="inner-div-container">
          <Card style={{ width: "74%" }}>
            <CardTitle className="card-title-main">
              <div
                style={{
                  display:"flex",
                  columnGap:"7px",
                  alignItems:"center",
                  cursor: "pointer",
                  borderBottom: network.isNetwork
                    ? "2px solid #736A6A"
                    : "none",
                }}
                onClick={() =>
                  setNetwork({
                    isNetwork: true,
                    isOthers: false,
                  })
                }
              >
                <ShareIcon style={{fontSize:"15px"}}/>
               <div>Network</div>
              </div>

              <div>
                <Button className="btn-other-actions"
                aria-controls={open ? "demo-customized-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open ? "true" : undefined}
                variant="contained"
                disableElevation
                endIcon={<KeyboardArrowDownIcon />}
                style={{
                  cursor: "pointer",
                  borderBottom: network.isOthers ? "2px solid #736A6A" : "none",
                }}
                onClick={(event) => {
                  setNetwork({
                    isNetwork: false,
                    isOthers: true,
                  });
                  handleClick(event);
                }}
                onClose={handleClose}
              >
                Other Actions
                </Button>
                <StyledMenu
                  id="demo-customized-menu"
                  MenuListProps={{
                    "aria-labelledby": "demo-customized-button",
                  }}
                  anchorEl={anchorEl}
                  open={open}
                  onClose={handleClose}
                >
                  <MenuItem
                    onClick={() => {
                      handleClose(),
                        setMenuItems({
                          autoSetup: true,
                          resetSession: false,
                          encryptData: false,
                          deviceInfo: false,
                          threadCount: false,
                          installations: false,
                          console: false,
                        });
                    }}
                  >
                    <SettingsIcon />
                    AutoSetUp
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      handleClose(),
                        setMenuItems({
                          autoSetup: false,
                          resetSession: true,
                          encryptData: false,
                          deviceInfo: false,
                          threadCount: false,
                          installations: false,
                          console: false,
                        });
                    }}
                  >
                    <ReplayIcon />
                    Reset Session
                  </MenuItem>

                  <MenuItem
                    onClick={() => {
                      setMenuItems({
                        autoSetup: false,
                        resetSession: false,
                        encryptData: true,
                        deviceInfo: false,
                        threadCount: false,
                        installations: false,
                        console: false,
                      }),
                        handleClose();
                    }}
                  >
                    <EnhancedEncryptionIcon />
                    Encrypt Data
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setMenuItems({
                        autoSetup: false,
                        resetSession: false,
                        encryptData: false,
                        deviceInfo: true,
                        threadCount: false,
                        installations: false,
                        console: false,
                      }),
                        handleClose();
                    }}
                  >
                    <ComputerIcon />
                    Device Information
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setMenuItems({
                        autoSetup: false,
                        resetSession: false,
                        encryptData: false,
                        deviceInfo: false,
                        threadCount: true,
                        installations: false,
                        console: false,
                      }),
                        handleClose();
                    }}
                  >
                    <FormatAlignJustifyIcon />
                    Real Time Indicator Thread Count
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setMenuItems({
                        autoSetup: false,
                        resetSession: false,
                        encryptData: false,
                        deviceInfo: false,
                        threadCount: false,
                        installations: true,
                        console: false,
                      }),
                        handleClose();
                    }}
                  >
                    <StorageIcon/>
                    Installations
                  </MenuItem>
                  <MenuItem
                    onClick={() => {
                      setMenuItems({
                        autoSetup: false,
                        resetSession: false,
                        encryptData: false,
                        deviceInfo: false,
                        threadCount: false,
                        installations: false,
                        console: true,
                      }),
                        handleClose();
                    }}
                  >
                    <ArticleIcon />
                    Console
                  </MenuItem>
                </StyledMenu>
              </div>
            </CardTitle>
            <CardContent className="card-content-main">
              {network.isNetwork ? (
                <div>
                  <div className="inner-nav">
                    <Box sx={{ width: "100%" }}>
                      <Tabs
                        className="tabs-main"
                        value={selectedValue}
                        onChange={handleChange}
                        textColor="secondary"
                        indicatorColor="secondary"
                        aria-label="secondary tabs example"
                      >
                        <Tab
                          value="one"
                          iconPosition="start"
                          icon={<ArticleIcon />}
                          label="Display"
                          className="tab-network"
                          onClick={() =>
                            setNetworkTabs({
                              isIP: false,
                              isProxy: false,
                              isRoutes: false,
                              isDisplay: true,
                            })
                          }
                          style={{
                            backgroundColor: networkTabs.isDisplay
                              ? "#E2E5EB"
                              : "#F5F5F5",
                            border: networkTabs.isDisplay
                              ? "none"
                              : "1px solid #FFFFFF",
                          }}
                        />
                        <Tab
                          value="two"
                          iconPosition="start"
                          icon={<RouterIcon />}
                          label="Routes"
                          className="tab-network"
                          onClick={() =>
                            setNetworkTabs({
                              isIP: false,
                              isProxy: false,
                              isRoutes: true,
                              isDisplay: false,
                            })
                          }
                          style={{
                            backgroundColor: networkTabs.isRoutes
                              ? "#E2E5EB"
                              : "#F5F5F5",
                            border: networkTabs.isRoutes
                              ? "none"
                              : "1px solid #FFFFFF",
                          }}
                        />
                        <Tab
                          value="three"
                          iconPosition="start"
                          icon={<LanguageIcon />}
                          label="IP Configuration"
                          className="tab-network"
                          onClick={() =>
                            setNetworkTabs({
                              isIP: true,
                              isProxy: false,
                              isRoutes: false,
                              isDisplay: false,
                            })
                          }
                          style={{
                            backgroundColor: networkTabs.isIP
                              ? "#E2E5EB"
                              : "#F5F5F5",
                            border: networkTabs.isIP
                              ? "none"
                              : "1px solid #FFFFFF",
                          }}
                        />
                        <Tab
                          value="four"
                          iconPosition="start"
                          icon={<StorageIcon />}
                          label="Proxy"
                          className="tab-network"
                          onClick={() =>
                            setNetworkTabs({
                              isIP: false,
                              isProxy: true,
                              isRoutes: false,
                              isDisplay: false,
                            })
                          }
                          style={{
                            backgroundColor: networkTabs.isProxy
                              ? "#E2E5EB"
                              : "#F5F5F5",
                            border: networkTabs.isProxy
                              ? "none"
                              : "1px solid #FFFFFF",
                          }}
                        />
                      </Tabs>
                    </Box>
                  </div>
                  <div className="container-inner">
                    {console.log(menuItems.resetSession, "resetsession")}
                    {networkTabs.isRoutes && <Routes fetchData={fetchData}/>}
                    {networkTabs.isProxy && <Proxy />}
                    {networkTabs.isIP && <IPConfiguration />}
                    {networkTabs.isDisplay && <Display fetchData={fetchData}/>}
                  </div>
                </div>
              ) : (
                <div style={{ width: "100%" }}>
                  {menuItems.autoSetup && <AutoSetup />}
                  {menuItems.resetSession && <ResetSession />}
                  {menuItems.encryptData && <EncryptData/>}
                  {menuItems.threadCount && <ThreadCount/>}
                  {menuItems.installations && <Installations/>}
                </div>
              )}
            </CardContent>
          </Card>
          <div
            style={{
              width: "38%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              rowGap: "24px",
              justifyContent: "space-between",
            }}
          >
            <Card style={{ width: "100%" }}>
              <CardTitle
                className="card-title-inner"
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <b>Tomcat Status</b>
                </div>
                <Tooltip title="Restart Tomcat">
                  <RestartAltRoundedIcon
                    style={{
                      fontSize: "22px",
                      color: "#2d1b7b",
                      cursor: "pointer",
                    }}
                  />
                </Tooltip>
              </CardTitle>
              <CardContent
                style={{
                  display: "flex",
                  columnGap: "9px",
                  padding: "7px 10px 16px 19px",
                  alignItems: "center",
                 
                }}
              >
                <div
                  style={{
                    paddingTop: "10px",
                    fontSize: "15px",
                    paddingLeft: "5px",
                    color: "#736A6A",
                  }}
                >
                  <b>PID:</b>
                </div>
                <div
                  style={{
                    color: "#23BB2D",
                    paddingTop: "10px",
                    fontSize: "19px",
                  }}
                >
                  <b>{pId?.length > 0 && pId}</b>
                </div>
              </CardContent>
            </Card>
            <Card style={{ width: "100%" }}>
              <CardTitle className="card-title-inner">
                <b>Tomcat Activity</b>
              </CardTitle>
              <CardContent className="card-content-activity">
                <TableContainer className="table-container-profile">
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
                              <span style={{ color: "#C38C55" }}>
                                <b>{item.date}</b>
                              </span>
                              <span style={{ color: "black" }}>at</span>
                              <span style={{ color: "rgb(127 25 168)" }}>
                                <b>{item.time}</b>
                              </span>
                            </div>
                          </TableCell>
                          <TableCell className="table-cell-profile">
                            <Chip
                              className="chip-profile"
                              label={`${item.elapsed_time} ${item.unit}`}
                              style={{
                                border: "1px solid #C38C55",
                                background: "rgb(247 243 243)",
                                fontWeight: "bold",
                                color: "rgb(127 25 168)",
                              }}
                              variant="outlined"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ServiceManagementInHouse;
