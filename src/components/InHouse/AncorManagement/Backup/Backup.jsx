import React, { useEffect, useState } from "react";
import SyncIcon from "@mui/icons-material/Sync";
import Tooltip from "@mui/material/Tooltip";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Switch from "@mui/material/Switch";
import "./Backup.css";
import { Button } from "@mui/material";
import HighlightOffIcon from "@mui/icons-material/HighlightOff";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import SettingsIcon from "@mui/icons-material/Settings";
import { CardTitle } from "react-bootstrap";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

function Backup({}) {
  const [isBackup, setIsBackup] = useState(false);
  const [days, setDays] = useState(0);

  const handleClick = (index, event) => {
    setChipIndex((prev) => {
      if (prev.includes(index)) {
        return prev.filter((chipIndex) => chipIndex !== index);
      } else {
        return [...prev, index];
      }
    });
    // setId((prevId) => {
    //   if (prevId.includes(loginid)) {
    //     return prevId?.filter((userId) => userId !== loginid);
    //   } else {
    //     return [...prevId, loginid];
    //   }
    // });
  };
  // const handleSelectAllClick = (event) => {
  //   if (selectedRows.length === rows.length) {
  //     setSelectedRows([]);
  //     // setId([]);
  //   } else {
  //     // setSelectedRows(rows.map((row) => row.UID));
  //     // setId(rows.map((row) => row.login_id));
  //   }
  // };

  return (
    <div style={{ position: "relative" }}>
      <div className="sync-ancor">
        <div
          style={{
            color: "rgb(115, 106, 106)",
            paddingLeft: "15px",
            fontSize: "20px",
          }}
        >
          <b>Backup And Restore</b>
        </div>
        <div
          style={{
            display: "flex",
            columnGap: "22px",
            justifyContent: "flex-end",
            alignItems: "center",
            paddingLeft: "5px",
          }}
        >
          <Tooltip title="Backup now">
            <SettingsBackupRestoreIcon
              style={{
                fontSize: "25px",
                color: "#736A6A",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            />
          </Tooltip>
          <Tooltip title="Configure">
            <SettingsIcon
              onClick={() => setIsBackup(true)}
              style={{
                fontSize: "25px",
                color: "#736A6A",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            />
          </Tooltip>
        </div>
      </div>

      <div className="backup-ancor">
        {!isBackup ? (
          <div className="card1-backup">
            <Card className="card-style">
              <CardTitle>
                <div className="card1-main-div">
                  <div className="card1-inner-div1">
                    <CheckCircleOutlineIcon
                      style={{ fontSize: "25px", color: "#23BB2D" }}
                    />
                    <div style={{ fontSize: "21px", color: "#736A6A" }}>
                      <b>Backup Data</b>
                    </div>
                  </div>
                  <div>
                    <div style={{ paddingBottom: "8px", color: "#736A6A" }}>
                      <span>
                        <b>Status:</b>
                      </span>
                      <span style={{ color: "#23BB2D", paddingLeft: "5px" }}>
                        Success
                      </span>
                    </div>
                    <div>
                      <span style={{ color: "#736A6A" }}>
                        <b>Date:</b>
                      </span>
                      <span style={{ paddingLeft: "5px" }}>4 April 2024</span>
                    </div>
                  </div>
                </div>
              </CardTitle>
              <CardContent>
                <div>Backup Details....</div>
              </CardContent>
            </Card>
          </div>
        ) : (
          <Card sx={{ minWidth: 275 }} className="configure-main">
          <CardTitle style={{ fontSize: "16px",padding:"10px", paddingLeft: "14px",backgroundColor:"#ECF0F5",color:"#736A6A" }}>
                  <b>Ancor Configuration</b>
                </CardTitle>
              <CardContent className="card-content-config">
            <div style={{ paddingBottom: "13px" }}>
              <span style={{ paddingLeft: "10px", paddingRight: "34px" }}>
                <b>Backup Status</b>
              </span>
              <Switch defaultChecked />
            </div>

            <div
              style={{
                paddingLeft: "10px",
                display: "flex",
                columnGap: "22px",
                alignItems: "center",
              }}
            >
              <div>
                {" "}
                <b>Schedule Backup</b>
              </div>
              <div>
                <input
                  type="number"
                  placeholder="Backup for every n days"
                  style={{
                    border: "1px solid #C4C4C4",
                    padding: "2px",
                  }}
                  className="input-login"
                  value={days}
                  onChange={(event) => setDays(event.target.value)}
                ></input>
              </div>
            </div>
            {console.log(days, "days")}
            {days == 1 ? (
              <div className="backup-text">
                <b>Backup will be scheduled for every {days} day</b>
              </div>
            ) : (
              <div
                className="backup-text"
                style={{
                  color: days === 0 || !days ? "white" : "rgb(35, 187, 45)",
                }}
              >
                <b>Backup will be scheduled for every {days} days</b>
              </div>
            )}
            <div
              style={{
                display: "flex",
                columnGap: "18px",
                justifyContent:"flex-end"
              
              }}
            >
              <Button
                style={{
                  border: "1px solid #3C8DBC",
                  color: "black",
                  textTransform: "none",
                  padding: "3px",
                  borderRadius: "4px",
                }}
                onClick={() => setIsBackup(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => EditUser()}
                style={{
                  backgroundColor: "#3C8DBC",
                  color: "white",
                  textTransform: "none",
                  padding: "3px",
                  borderRadius: "4px",
                }}
              >
                Configure
              </Button>
              </div>
              </CardContent>
      
          </Card>
        )}
        <div className="card2-backup">
          <Card className="card-paper">
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Backup and Restore Status</b>
            </CardTitle>
            <CardContent>
              <List className="list-backup">
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <CheckCircleOutlineIcon
                        style={{ fontSize: "20px", color: "#23BB2D" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Backup Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Backup</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <HighlightOffIcon
                        style={{ fontSize: "20px", color: "red" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Restore Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Restore</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <CheckCircleOutlineIcon
                        style={{ fontSize: "20px", color: "#23BB2D" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Backup Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Backup</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <CheckCircleOutlineIcon
                        style={{ fontSize: "20px", color: "#23BB2D" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Backup Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Backup</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <CheckCircleOutlineIcon
                        style={{ fontSize: "20px", color: "#23BB2D" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Restore Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Restore</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon
                      style={{ minWidth: "25px", paddingBottom: "20px" }}
                    >
                      <HighlightOffIcon
                        style={{ fontSize: "20px", color: "red" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Backup Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Backup</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem>
                {/* <ListItem disablePadding className="list-item">
                  <ListItemButton className="list-button">
                    <ListItemIcon style={{ minWidth: "25px" }}>
                      <HighlightOffIcon
                        style={{ fontSize: "20px", color: "red" }}
                      />
                    </ListItemIcon>
                    <ListItemText>
                      <div style={{ fontSize: "17px" }}>
                        <b>Backup Data</b>
                      </div>
                      <div style={{ fontSize: "13px" }}>Backup</div>
                    </ListItemText>
                  </ListItemButton>
                </ListItem> */}
              </List>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
export default Backup;
