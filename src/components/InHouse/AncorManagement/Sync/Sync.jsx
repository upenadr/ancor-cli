import React, { useEffect, useState } from "react";
import SyncIcon from "@mui/icons-material/Sync";
import Tooltip from "@mui/material/Tooltip";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import { CardTitle } from "react-bootstrap";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import DoneIcon from "@mui/icons-material/Done";
import syncData from "../../../../Config/syncData.json";
import "./Sync.css";
import { Button } from "@mui/material";

function Sync({}) {
  const [selectedChipIndices, setSelectedChipIndices] = useState([]);

  const handleClick = (index) => {
    setSelectedChipIndices((prevState) => {
      const isSelected = prevState.includes(index);
      return isSelected
        ? prevState.filter((item) => item !== index)
        : [...prevState, index];
    });
  };
  // setId((prevId) => {
  //   if (prevId.includes(loginid)) {
  //     return prevId?.filter((userId) => userId !== loginid);
  //   } else {
  //     return [...prevId, loginid];
  //   }
  // });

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
            color: "#736A6A",
            paddingLeft: "15px",
            color: "rgb(115, 106, 106)",
            fontSize: "20px",
          }}
        >
          <b>Sync</b>
        </div>
        <div>
          <Tooltip title="Sync All">
            <SyncIcon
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
      <div className="sync-main-div">
        <div className="sync-card">
          <Card className="card-sync">
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Sync Now</b>
            </CardTitle>
            <CardContent>
              <div style={{color:"#3C8DBC"}}>Select the fields which you want to Sync</div>
              <div style={{ width: "100%",paddingTop:"20px" }}>
                {Object.values(syncData)?.map((item, index) => (
                  <React.Fragment key={index}>
                    {index > 0 &&
                      (index % 3 === 0 || index === syncData.length - 1) && (
                        <br />
                      )}

                    <Chip
                      className="chip-sync"
                      key={index}
                      style={{
                        marginRight: "20px",
                        marginBottom: "20px",
                        cursor: "pointer",
                        backgroundColor: selectedChipIndices.includes(index)
                          ? "rgb(35, 187, 45)"
                          : "#F5F5F5",
                        color: selectedChipIndices.includes(index)
                          ? "white"
                          : "black",
                        border: selectedChipIndices.includes(index)
                          ? "none"
                          : " 1px solid #3c8dbc",
                      }}
                      label={item}
                      variant="outlined"
                      onClick={() => handleClick(index)}
                      deleteIcon={<DoneIcon />}
                      sx={{
                        "& .MuiChip-label": { fontWeight: "bold" },
                      }}
                    />
                  </React.Fragment>
                ))}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    paddingTop: "10px",
                  }}
                >
                  <Button
                    // onClick={() => PackageBuild()}
                    style={{
                      backgroundColor: "#3C8DBC",
                      borderRadius: "4px",
                      color: "white",
                      textTransform: "none",
                    }}
                  >
                    Sync Now
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="sync-status-div">
          <Card className="card-sync">
            <CardTitle
              style={{
                fontSize: "16px",
                padding: "10px",
                paddingLeft: "14px",
                backgroundColor: "#ECF0F5",
                color: "#736A6A",
              }}
            >
              <b>Sync Status</b>
            </CardTitle>
            <CardContent>
              <div> Sync Status(Graphical rep)</div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
export default Sync;
