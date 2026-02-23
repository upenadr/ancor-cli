import React, { useEffect, useState } from "react";
import "./ThreadCount.css";
import { Button } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { CardTitle } from "react-bootstrap";

function ThreadCount() {
  return (
    <div className="container-autosetup">
      <Card sx={{ minWidth: 275, width: "100%", boxShadow: "none" }}>
        <CardTitle
          className="card-title-autosetup"
          style={{ fontSize: "20px", paddingLeft: "17px" }}
        >
          <b>Real Time Indicator Thread Count</b>
        </CardTitle>
        <CardContent style={{ paddingTop: "0px" }}>
          <div className="text-design">
            <div>Maximum number of threads for handling event uploads are:</div>
            <div>20</div>
          </div>
          <div style={{ paddingTop: "20px" }}>
            <div
              style={{
                paddingTop: "10px",
                width: "72%",
                paddingTop: "10px",
              }}
            >
              <div style={{ width: "60%", color: "#4e8e4a" }}>
                Select the number of threads to handle event uploads
              </div>
              <div
                style={{
                  width: "100%",
                  paddingTop: "10px",
                  display: "flex",
                  columnGap: "10px",
                  alignItems: "center",
                }}
              >
                <input
                  style={{
                    padding: "10px",
                    border: "1px solid #6b5cb8",
                    borderRadius: "4px",
                    width: "67%",
                  }}
                  placeholder="Enter the number of threads"
                  type="number"
                />
                 <Button
              style={{
                backgroundColor: "#3C8DBC",
                borderRadius: "4px",
                color: "white",
                textTransform: "none",
              }}
            >
              Set
            </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default ThreadCount;
