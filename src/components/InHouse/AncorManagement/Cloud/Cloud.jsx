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
import "./Cloud.css";
import { Button } from "@mui/material";
import Switch from "@mui/material/Switch";

function Cloud({}) {
  return (
    <div>
      <div className="sync-ancor">
        
          <div   style={{ color: "#736A6A", fontSize: "20px", paddingLeft: "15px"}}>
          <b>Cloud Storage</b></div>
          <Tooltip title="Disable Cloud Deployment">
          <Switch defaultChecked />
          </Tooltip>
        </div>
    
      <div className="main-div-cloud">
      <div style={{ paddingTop: "12px" }} className="inner-div-cloud1">
      <Card sx={{ minWidth: 275}}>
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Cloud Storage Enabled Devices</b>
            </CardTitle>
            <CardContent style={{paddingBottom:"151px"}}>
              <div>
                <div>Devices list</div>
               
              </div>
            </CardContent>
          
          </Card>
        </div>
        <div className="inner-div-cloud1" style={{display:"flex",columnGap:"30px",width:"100%"}}>
          <Card sx={{ minWidth: 275,width:"54%"}}>
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Test Signed URL</b>
            </CardTitle>
            <CardContent>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  border: "1px solid #3C8DBC",
                }}
              >
                <div style={{ padding: "8px", color: "#736A6A" }}>
                  https://192.168.3.225/
                </div>
                <Button
                  style={{
                    backgroundColor: "#3C8DBC",
                    color: "white",
                    textTransform: "none",
                    borderRadius: "1px",
                  }}
                >
                  Test URL
                </Button>
              </div>
            </CardContent>
         
          </Card>
          <Card sx={{ minWidth: 275 }}>
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Enable Cloud Storage</b>
            </CardTitle>
            <CardContent>
              <div style={{display:"flex",alignItems:"center",width:"100%",columnGap:"4%",paddingRight:"187px"}}>
                <div>Cloud Access HMAC Key</div>
                <input style={{padding:"10px",border:"1px solid #3C8DBC",width:"50%",borderRadius:"4px"}}
                placeholder="Enter the Value"
                />
              </div>
            </CardContent>
            <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingTop: "31px",
                    paddingBottom:"11px",
                    paddingRight:"14px"
                  }}
                >
                  <Button
                    style={{
                      backgroundColor: "#3C8DBC",
                      borderRadius: "3px",
                      color: "white",
                      textTransform: "none",
                    }}
                  >
                    Enable
                  </Button>
                </div>
          </Card>
        </div>
       
      
      </div>
    </div>
  );
}
export default Cloud;
