import React, { useState, useEffect } from "react";
import "./Header.css";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { sanernow_logo } from "../../../assets/images/sanernow_logo";
import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Drawer from "@mui/material/Drawer";
import Button from "@mui/material/Button";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import LogoutIcon from "@mui/icons-material/Logout";

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: "center",
  color: theme.palette.text.secondary,
}));

function Header() {
  const [date, setDate] = useState(new Date());
  const [opendrawer, setopendrawer] = useState(false);

  useEffect(() => {
    var timer = setInterval(() => setDate(new Date()), 1000);
    // let urlparam = new URLSearchParams(params.search);
    return function cleanup() {
      clearInterval(timer);
    };
  }, []);

  return (
    <>
      <div
        style={{
          width: "100%",
          backgroundColor: "#23BB2D",
          height: "5px",
          zIndex: "1070",
          position: "fixed",
        }}
      ></div>
      <div
        style={{
          width: "100%",
          backgroundColor: "#F5F5F5",
          display: "flex",
          columnGap: "220px",
          alignItems: "center",
          zIndex: "1060",
          position: "fixed",
        }}
      >
        <span style={{ width: "70%" }}>
          <img
            src={sanernow_logo}
            alt="SanerNow-Logo"
            style={{ maxWidth: "200px", height: "40px", paddingLeft: "10px" }}
          />
        </span>
        <span
          style={{
            display: "flex",
            columnGap: "30px",
            alignItems: "center",
            width: "30%",
            justifyContent: "center",
          }}
        >
          <div>
            <i
              className="fa fa-search"
              style={{ cursor: "pointer", color: "#033761", fontSize: "23px" }}
            ></i>
          </div>

          <div title="time" className="time-container">
            <span className="unit" style={{ paddingRight: "5px" }}>
              {date.toDateString()?.slice(0, -4)}
            </span>
            <span className="unit">{date.getHours() % 12 || 12}</span>
            <span className="unit">:</span>
            <span className="unit">
              {date.getMinutes() < 10
                ? "0" + date.getMinutes()
                : date.getMinutes()}
            </span>
            <span className="unit">:</span>
            <span className="unit">
              {date.getSeconds() < 10
                ? "0" + date.getSeconds()
                : date.getSeconds()}
            </span>
            <span className="unit" style={{ paddingLeft: "5px" }}>
              PM
            </span>
          </div>
          <div
            style={{ display: "flex", columnGap: "10px", cursor: "pointer" }}
            onClick={() => setopendrawer(true)}
          >
            <span>
              <i
                className="fa fa-user"
                style={{
                  cursor: "pointer",
                  color: "#033761",
                  fontSize: "14px",
                }}
              ></i>
            </span>
            <span>admin</span>
            <span>
              <i
                className="fa fa-angle-down"
                style={{
                  color: "#033761",
                  fontSize: "14px",
                }}
              ></i>
            </span>
          </div>
          {opendrawer && (
            <div>
              <Drawer
                sx={{
                  width: 200,
                  flexShrink: 0,
                  "& .MuiDrawer-paper": {
                    width: 398,
                    top: "44px",
                    background: "#F5F5F5",
                  },
                  "& .MuiBackdrop-root": {
                    top: "44px",
                  },
                }}
                anchor="right"
                open={opendrawer}
                onClose={() => setopendrawer(false)}
              >
                <List>
                  <ListItem
                    disablePadding
                    style={{
                      justifyContent: "flex-end",
                      paddingRight: "11px",
                      paddingTop: "10px",
                    }}
                  >
                    <a
                      style={{
                        backgroundColor: "#ED505E",
                        color: "white",
                        textTransform: "none",
                        borderRadius: "2px",
                        display: "flex",
                        columnGap: "5px",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "2px 6px 2px 5px",
                      }}
                      href="/control.jsp?command=logout&amp;_msp@@Name=true"
                      className="text-logout"
                    >
                      <span>
                        <LogoutIcon
                          style={{ fontSize: "18px", paddingTop: "4px" }}
                        />
                      </span>
                      <span>Logout</span>
                    </a>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton style={{ backgroundColor: "transparent" }}>
                      <ListItemIcon style={{ cursor: "default" }}>
                        <AccountCircleIcon
                          style={{
                            fontSize: "100px",
                            color: "#23BB2D",
                            padding: "5px 14px 0px 130px",
                          }}
                        />
                      </ListItemIcon>
                    </ListItemButton>
                  </ListItem>
                </List>
                <Divider />
              
              </Drawer>
            </div>
          )}
        </span>
      </div>
    </>
  );
}
export default Header;
