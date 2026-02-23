import React, { useEffect, useState, useRef, useContext } from "react";
import "./Sidebar.css";
import logoutPngActive from "../../assets/images/logout_active.png";
import logoutPng from "../../assets/images/logout.png";
import eye from "../../assets/images/eye.svg";
import stats from "../../assets/images/stats.svg";
import bars from "../../assets/images/bars.svg";
import gear from "../../assets/images/gear.svg";
import { Divider } from "@mui/material";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import xmark from "../../assets/images/xmark.svg";
import DrawerComponent from "../Drawer/DrawerComponent";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import control from "../../assets/images/control.png";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import { Link } from "react-router-dom";
import KibanaDashboard from "../KibanaDashboard";
import UserTypeContext from "../../context/UserTypeContext";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  // border: `1px solid ${theme.palette.divider}`,
  "background-color": "#222d32",
  color: "white",
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    // expandIcon={<ArrowForwardIosSharpIcon sx={{ fontSize: '0.9rem',color:"white" }} />}
    {...props}
  />
))(({ theme }) => ({
  flexDirection: "row",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

function Sidebar() {
  const [showText, setShowText] = useState({
    logout: false,
    DataVisibility: false,
    LogsVisibility:false,
    controlpanel: false,
    statistics: false,
  });
  const {
    userType,
    selectedService,
    setSelectedService,
    selectedItem,
    setSelectedItem,
    tokenSet,
  } = useContext(UserTypeContext);
  const [openDrawer, setOpenDrawer] = useState(false);
  const [expanded, setExpanded] = useState("panel1");
  const [listServices, setListServices] = useState(false);
  const [openKibana, setOpenKibana] = useState({flag:false,type:""});
  const DrawerRef = useRef(null);
  const DrawRef = useRef(null);

  const handleChange = (panel) => (event, newExpanded) => {
    if (panel !== "panel1" && newExpanded) {
      setExpanded(panel);
    } else if (panel !== "panel1" && !newExpanded) {
      setExpanded("panel1");
    } else {
      setExpanded(newExpanded ? panel : false);
    }
  };
  const handleOutsideClick = (event) => {
    if (
      DrawerRef.current &&
      DrawerRef.current !== event.target &&
      openDrawer &&
      event.target !== DrawRef.current
    ) {
      setOpenDrawer(false);
    }
  };

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  useEffect(() => {
    if (selectedItem || openKibana || selectedService) {
      setOpenDrawer(false);
    }
  }, [selectedItem, openKibana, selectedService]);

  return (
    <div
      style={{
        position: "fixed",
        zIndex: "1050",
        marginTop: "45px",
        width: "100%",
      }}
    >
      {/* {isUsers&&(
      <Users/>
      )} */}

      {openDrawer ? (
        <aside
          className="main-sidebar-onexpand fixed-custm"
          style={{ position: "fixed" }}
          ref={DrawerRef}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              width: "100%",
              marginBottom: "27px",
              cursor: "pointer",
              backgroundColor: "#80CBFA",
            }}
          >
            <span
              style={{
                color: "white",
                fontSize: "18px",
                padding: "7px",
                width: "100%",
              }}
            >
              <b>Server Admin</b>
            </span>
            <span>
              <i
                className="fa fa-angle-left"
                style={{
                  fontSize: "26px",
                  color: "white",
                  paddingRight: "15px",
                }}
                onClick={() => setOpenDrawer(false)}
              ></i>
            </span>
          </div>

          <ul className="sidebar-menu">
            <li
              className="active treeview"
              style={{ marginBottom: "15px", position: "relative" }}
            >
              <div className="drawer-items" onClick={() => setOpenKibana({flag:true,type:"Logs"})}>
                <span className="sidebar-image">
                  <i className="fa fa-eye"></i>
                </span>
                <span
                  style={{ marginLeft: "40px", paddingTop: "6px" }}
                  onClick={() => setOpenKibana({flag:false,type:"Logs"})}
                >
                  {" "}
                   Visibility of Logs
                </span>
              </div>
            </li>
            <li
              className="active treeview"
              style={{ marginBottom: "15px", position: "relative" }}
            >
              <div className="drawer-items" onClick={() => setOpenKibana({flag:true,type:"Data"})}>
                <span className="sidebar-image">
                <i class="fa fa-database" aria-hidden="true"></i>
                </span>
                <span
                  style={{ marginLeft: "40px", paddingTop: "6px" }}
                  onClick={() => setOpenKibana({flag:false,type:"Data"})}
                >
                  {" "}
                   Visibility of Data
                </span>
              </div>
            </li>

            <li
              className="active treeview"
              style={{ marginBottom: "15px", position: "relative" }}
            >
              <Accordion
                expanded={expanded && "panel1"}
                onChange={handleChange("panel1")}
                style={{ top: "-12px" }}
              >
                <AccordionSummary
                  aria-controls="panel1d-content"
                  id="panel1d-header"
                >
                  <div
                    onClick={() => setOpenKibana(false)}
                    style={{
                      display: "flex",
                      columnGap: "47px",
                      left: "0px",
                    }}
                  >
                    <span className="sidebar-image">
                      <i className="fa fa-cog"></i>
                    </span>
                    <div
                      style={{
                        display: "flex",
                        columnGap: "10px",
                        justifyContent: "center",
                        width: "97%",
                        alignItems: "center",
                      }}
                    >
                      <Typography
                        style={{ marginLeft: "15px", padding: "4px" }}
                      >
                        Services
                      </Typography>

                      <ArrowForwardIosSharpIcon
                        sx={{
                          fontSize: "0.9rem",
                          color: "white",
                          transform: expanded && "rotate(90deg)",
                          transition: "transform 0.3s ease-in-out",
                        }}
                      />
                    </div>
                  </div>
                </AccordionSummary>
                <div
                  style={{ position: "absolute", left: "28px" }}
                  onClick={() => setOpenKibana(false)}
                >
                  <AccordionDetails className="accordion-padding">
                    <div
                      expanded={expanded && expanded === "panel2"}
                      onChange={handleChange("panel2")}
                    >
                      {/* <Link
                        to={"/services/accountmanagement"}
                        style={{
                          color: "white",
                          textDecoration: "none",
                        }}
                      > */}
                      <AccordionSummary
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            columnGap: "16px",
                            padding: "0px",
                          }}
                        >
                          <Typography ref={DrawRef}>User Management</Typography>

                          <ArrowForwardIosSharpIcon
                            sx={{
                              fontSize: "0.9rem",
                              color: "white",
                              transform:
                                expanded === "panel2"
                                  ? "rotate(90deg)"
                                  : "none",
                              transition: "transform 0.3s ease-in-out",
                            }}
                          />
                        </div>
                      </AccordionSummary>
                      {/* </Link> */}
                      <AccordionDetails className="accordion-padding">
                        <Accordion style={{ left: "12px" }}>
                          <Link
                            to={`/services/usermanagement${
                              tokenSet ? `?con-badge=${tokenSet}` : ""
                            }`}
                            style={{
                              color: "white",
                              textDecoration: "none",
                            }}
                          >
                            <AccordionSummary
                              aria-controls="panel1d-content"
                              id="panel1d-header"
                              onClick={() => {
                                setSelectedItem("adminusers"),
                                  setSelectedService("");
                                setOpenKibana({flag:false,type:""});
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  columnGap: "16px",
                                }}
                              >
                                <Typography>Administrators</Typography>
                              </div>
                            </AccordionSummary>
                          </Link>
                          <AccordionDetails className="accordion-padding"></AccordionDetails>
                        </Accordion>
                        <Accordion style={{ left: "12px" }}>
                          <Link
                            to={`/services/usermanagement${
                              tokenSet ? `?con-badge=${tokenSet}` : ""
                            }`}
                            style={{
                              color: "white",
                              textDecoration: "none",
                            }}
                          >
                            <AccordionSummary
                              aria-controls="panel1d-content"
                              id="panel1d-header"
                              onClick={() => {
                                setSelectedItem("applicationusers"),
                                  setSelectedService("");
                                setOpenKibana(false);
                              }}
                            >
                              <div
                                style={{
                                  display: "flex",
                                  justifyContent: "center",
                                  alignItems: "center",
                                  columnGap: "16px",
                                }}
                              >
                                <Typography>Applications</Typography>
                              </div>
                            </AccordionSummary>
                          </Link>
                          <AccordionDetails className="accordion-padding"></AccordionDetails>
                        </Accordion>
                        {userType === "cloud" && (
                          <Accordion style={{ left: "12px" }}>
                            <Link
                              to={`/services/usermanagement${
                                tokenSet ? `?con-badge=${tokenSet}` : ""
                              }`}
                              style={{
                                color: "white",
                                textDecoration: "none",
                              }}
                            >
                              <AccordionSummary
                                aria-controls="panel1d-content"
                                id="panel1d-header"
                                onClick={() => {
                                  setSelectedItem("ancorusers"),
                                    setSelectedService("");
                                  setOpenKibana(false);
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    columnGap: "16px",
                                  }}
                                >
                                  <Typography>InHouse Servers</Typography>
                                </div>
                              </AccordionSummary>
                            </Link>

                            <AccordionDetails className="accordion-padding"></AccordionDetails>
                          </Accordion>
                        )}
                        {userType === "cloud" && (
                          <Accordion style={{ left: "12px" }}>
                            <Link
                              to={`/services/usermanagement${
                                tokenSet ? `?con-badge=${tokenSet}` : ""
                              }`}
                              style={{
                                color: "white",
                                textDecoration: "none",
                              }}
                            >
                              <AccordionSummary
                                aria-controls="panel1d-content"
                                id="panel1d-header"
                                onClick={() => {
                                  setSelectedItem("otherusers"),
                                    setSelectedService("");
                                  setOpenKibana(false);
                                }}
                              >
                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    columnGap: "16px",
                                  }}
                                >
                                  <Typography>Other Users</Typography>
                                </div>
                              </AccordionSummary>
                            </Link>
                            <AccordionDetails className="accordion-padding"></AccordionDetails>
                          </Accordion>
                        )}
                      </AccordionDetails>
                    </div>

                    <Accordion
                      expanded={expanded && expanded === "panel3"}
                      onChange={handleChange("panel3")}
                    >
                      <AccordionSummary
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                        onClick={() => {
                          setSelectedService("ancormanagement"),
                            setSelectedItem("");
                          setOpenKibana(false);
                        }}
                      >
                        <Link
                          to={`/services/ancormanagement${
                            tokenSet ? `?con-badge=${tokenSet}` : ""
                          }`}
                          style={{
                            color: "white",
                            textDecoration: "none",
                          }}
                        >
                          <div
                            onClick={() => setOpenKibana(false)}
                            style={{
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              columnGap: "10px",
                            }}
                          >
                            <Typography>Ancor Management</Typography>

                            {/* <ArrowForwardIosSharpIcon
                              sx={{
                                fontSize: "0.9rem",
                                color: "white",
                                transform:
                                  expanded === "panel3"
                                    ? "rotate(90deg)"
                                    : "none",
                                transition: "transform 0.3s ease-in-out",
                              }}
                            /> */}
                          </div>
                        </Link>
                      </AccordionSummary>
                    </Accordion>
                    {userType === "cloud" && (
                      <Accordion
                        expanded={expanded && expanded === "panel4"}
                        onChange={handleChange("panel4")}
                      >
                        <AccordionSummary
                          aria-controls="panel1d-content"
                          id="panel1d-header"
                          onClick={() => {
                            setSelectedService("policymanagement"),
                              setSelectedItem("");
                          }}
                        >
                          <Link
                            to={`/services/policymanagement${
                              tokenSet ? `?con-badge=${tokenSet}` : ""
                            }`}
                            style={{
                              color: "white",
                              textDecoration: "none",
                            }}
                          >
                            <div
                              onClick={() => setOpenKibana(false)}
                              style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                columnGap: "10px",
                              }}
                            >
                              <Typography>Policy Management</Typography>

                              {/* <ArrowForwardIosSharpIcon
                              sx={{
                                fontSize: "0.9rem",
                                color: "white",
                                transform:
                                  expanded === "panel4"
                                    ? "rotate(90deg)"
                                    : "none",
                                transition: "transform 0.3s ease-in-out",
                              }}
                            /> */}
                            </div>
                          </Link>
                        </AccordionSummary>
                      </Accordion>
                    )}
                    {userType === "cloud" && (
                      <Accordion
                        expanded={expanded && expanded === "panel5"}
                        onChange={handleChange("panel5")}
                      >
                        <Link
                          to={`/services/profilemanagement${
                            tokenSet ? `?con-badge=${tokenSet}` : ""
                          }`}
                          style={{
                            color: "white",
                            textDecoration: "none",
                          }}
                        >
                          <AccordionSummary
                            aria-controls="panel1d-content"
                            id="panel1d-header"
                          >
                            <div
                              onClick={() => setOpenKibana(false)}
                              style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                columnGap: "10px",
                              }}
                            >
                              <Typography>Profile Management</Typography>

                              {/* <ArrowForwardIosSharpIcon
                              sx={{
                                fontSize: "0.9rem",
                                color: "white",
                                transform:
                                  expanded === "panel5"
                                    ? "rotate(90deg)"
                                    : "none",
                                transition: "transform 0.3s ease-in-out",
                              }}
                            /> */}
                            </div>
                          </AccordionSummary>
                        </Link>
                      </Accordion>
                    )}
                    <Accordion
                      expanded={expanded && expanded === "panel6"}
                      onChange={handleChange("panel6")}
                    >
                      <AccordionSummary
                        aria-controls="panel1d-content"
                        id="panel1d-header"
                        onClick={() => {
                          setSelectedService("servicemanagement"),
                            setSelectedItem("");
                        }}
                      >
                        <div
                          onClick={() => setOpenKibana(false)}
                          style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            columnGap: "10px",
                          }}
                        >
                          <Link
                            to={`/services/servicemanagement${
                              tokenSet ? `?con-badge=${tokenSet}` : ""
                            }`}
                            style={{
                              color: "white",
                              textDecoration: "none",
                            }}
                          >
                            {" "}
                            <div onClick={() => setOpenKibana(false)}>
                              <Typography onClick={() => setListServices(true)}>
                                ServiceManagement
                              </Typography>
                            </div>
                          </Link>
                          {/* <ArrowForwardIosSharpIcon
                            sx={{
                              fontSize: "0.9rem",
                              color: "white",
                              transform:
                                expanded === "panel6"
                                  ? "rotate(90deg)"
                                  : "none",
                              transition: "transform 0.3s ease-in-out",
                            }}
                          /> */}
                        </div>
                      </AccordionSummary>
                    </Accordion>
                  </AccordionDetails>
                </div>
              </Accordion>
            </li>

            <li
              className="active treeview"
              style={{
                marginTop: "458px",
                borderTop: "1px solid #6f6f6f",
                position: "relative",
              }}
            >
              <div className="drawer-items">
                <span className="sidebar-image">
                  <a
                    className="logout-sidebar"
                    href="/control.jsp?command=logout&amp;_msp@@Name=true"
                  >
                    <i
                      class="fa fa-sign-out"
                      style={{ paddingTop: "15px" }}
                    ></i>
                  </a>
                </span>
                <span
                  style={{
                    marginLeft: "32px",
                    padding: "6px",
                    paddingTop: "15px",
                  }}
                >
                  <a
                    className="logout-sidebar"
                    href="/control.jsp?command=logout&amp;_msp@@Name=true"
                  >
                    Logout
                  </a>
                </span>
              </div>
            </li>
          </ul>
        </aside>
      ) : (
        <aside
          className="main-sidebar fixed-custm"
          style={{ position: "fixed" }}
          ref={DrawerRef}
        >
          <div
            style={{
              marginBottom: "27px",
              backgroundColor: "#80CBFA",
              fontSize: "18px",
              padding: "7px",
              color: "white",
              cursor: "pointer",
            }}
            onClick={(event) => {
              setOpenDrawer(true);
              event.stopPropagation();
            }}
          >
            <b>SA</b>
          </div>
          <ul className="sidebar-menu">
            <li
              onClick={(event) => {
                setOpenKibana(true),
                  setOpenDrawer(true),
                  event.stopPropagation();
              }}
              style={{ marginBottom: "15px" }}
              className={showText.LogsVisibility ? "active treeview" : "treeview"}
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  LogsVisibility: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  LogsVisibility: false,
                }));
              }}
            >
              <a className="sidebar-image">
                <i className="fa fa-eye"></i>
              </a>
            </li>
            <li
              onClick={(event) => {
                setOpenKibana(true),
                  setOpenDrawer(true),
                  event.stopPropagation();
              }}
              style={{ marginBottom: "15px" }}
              className={showText.DataVisibility ? "active treeview" : "treeview"}
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  DataVisibility: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  DataVisibility: false,
                }));
              }}
            >
              <a className="sidebar-image">
              <i class="fa fa-database" aria-hidden="true"></i>
              </a>
            </li>

            <li
              style={{ marginBottom: "15px" }}
              onClick={(event) => {
                setOpenDrawer(true), event.stopPropagation();
              }}
              className={showText.controlpanel ? "active treeview" : "treeview"}
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  controlpanel: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  controlpanel: false,
                }));
              }}
            >
              <a className="sidebar-image">
                <i class="fa fa-cog"></i>
              </a>
            </li>
            <li
              className={showText.logout ? "active treeview" : "treeview"}
              onMouseEnter={() => {
                setShowText({
                  logout: true,
                });
              }}
              onMouseLeave={() => {
                setShowText({ logout: false });
              }}
            >
              <a
                className="sidebar-image"
                href="/control.jsp?command=logout&amp;_msp@@Name=true"
              >
                <i class="fa fa-sign-out"></i>
              </a>
            </li>
          </ul>

          <ul style={{ listStyle: "none" }}>
            <li
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  LogsVisibility: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  LogsVisibility: false,
                }));
              }}
            >
              {showText.LogsVisibility && (
                <span
                  className="floated-links"
                  style={{
                    top: "52px",
                    left: "40px",
                    borderRadius: "0px 5px 5px 0px",
                    width: "100px",
                  }}
                >
                  <a>Visibility of Logs</a>
                </span>
              )}
            </li>
            <li
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  DataVisibility: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  DataVisibility: false,
                }));
              }}
            >
              {showText.DataVisibility && (
                <span
                  className="floated-links"
                  style={{
                    top: "105px",
                    left: "40px",
                    borderRadius: "0px 5px 5px 0px",
                    width: "100px",
                  }}
                >
                  <a>Visibility of Data</a>
                </span>
              )}
            </li>

            <li
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  controlpanel: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  controlpanel: false,
                }));
              }}
            >
              {showText.controlpanel && (
                <span
                  className="floated-links"
                  style={{
                    top: "155px",
                    left: "40px",
                    borderRadius: "0px 5px 5px 0px",
                    width: "100px",
                  }}
                >
                  <a>Services</a>
                </span>
              )}
            </li>
            <li
              onMouseEnter={() => {
                setShowText((prevState) => ({
                  ...prevState,
                  logout: true,
                }));
              }}
              onMouseLeave={() => {
                setShowText((prevState) => ({ ...prevState, logout: false }));
              }}
            >
              {showText.logout && (
                <span
                  className="floated-links"
                  style={{
                    top: "210px",
                    left: "40px",
                    borderRadius: "0px 5px 5px 0px",
                    width: "100px",
                  }}
                >
                  <a>Logout</a>
                </span>
              )}
            </li>
          </ul>
        </aside>
      )}
      {/* {selectedItem &&(
        <DataComponent/>
      )} */}

      {openKibana && <KibanaDashboard />}
    </div>
  );
}
export default Sidebar;
