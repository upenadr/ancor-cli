import React, { useEffect, useState } from "react";
import SyncIcon from "@mui/icons-material/Sync";
import Tooltip from "@mui/material/Tooltip";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { CardTitle } from "react-bootstrap";
import DoneIcon from "@mui/icons-material/Done";
import syncData from "../../../../Config/syncData.json";
import "./AncorConfiguration.css";
import UpdateIcon from "@mui/icons-material/Update";
import { Button } from "@mui/material";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import Switch from "@mui/material/Switch";

function AncorConfiguration({}) {
  return (
    <div>
      <div className="sync-ancor">
        <div style={{color: "#736A6A",fontSize:"20px",paddingLeft:"13px"  }}>
          <b>Ancor Configuration</b>
        </div>
      </div>
      <div className="main-div-cloud">
        <div className="inner-div-cloud1">
          <Card sx={{ minWidth: 275 }}>
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A" 
              }}
            >
              <b>Configure Key Store</b>
            </CardTitle>
            <CardContent>hiiiiiiiiiiiii</CardContent>
          </Card>
        </div>
        <div className="inner-div-cloud2">
          <div>
            <Card sx={{ minWidth: 275 }}>
              <CardTitle
                style={{
                  fontSize: "16px",
                  padding: "10px",
                  color: "#736A6A", 
                  paddingLeft: "14px",
                  backgroundColor: "#ECF0F5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span>
                  {" "}
                  <b>Ancor Upgrade</b>
                </span>
                <Tooltip title="Upgrade Now">
                  <UpdateIcon style={{ fontSize: "20px", cursor: "pointer" }} />
                </Tooltip>
              </CardTitle>
              <CardContent>
                <div>
                  <span>
                    <b>Version:</b>
                  </span>
                  <span style={{ paddingLeft: "7px", color: "#3C8DBC" }}>
                    <b>6.2</b>
                  </span>
                </div>

                <div
                  style={{
                    paddingTop: "8px",
                    display: "flex",
                    columnGap: "10px",
                    alignItems: "center",
                  }}
                >
                  <span>
                    <b>Last Upgrade Status:</b>
                  </span>

                  <div
                    style={{
                      display: "flex",
                      columnGap: "4px",
                      alignItems: "center",
                    }}
                  >
                    <CheckCircleOutlineIcon style={{ color: "#23BB2D" }} />
                    <span style={{ color: "#23BB2D" }}>
                      <b>Success</b>
                    </span>
                  </div>
                </div>
                <div style={{paddingTop:"12px"}}>
                  <span>
                    <b>Last Upgraded on:</b>
                  </span>
                  <span style={{ color: "#3C8DBC", paddingLeft: "7px" }}>
                    <b>21 April 2024</b>
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
          <div style={{ marginTop: "50px" }}>
            <Card sx={{ minWidth: 275 }}>
              <CardTitle
                style={{
                  fontSize: "16px",
                  padding: "10px",
                  paddingLeft: "14px",
                  backgroundColor: "#ECF0F5",
                  color: "#736A6A"
                }}
              >
                <b>Recaliberate Ancor</b>
              </CardTitle>
              <CardContent>hiiiiiiiiiiii</CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AncorConfiguration;
