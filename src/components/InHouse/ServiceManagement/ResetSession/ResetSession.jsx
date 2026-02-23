import React, { useEffect, useState } from "react";
import "./ResetSession.css";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import { CardTitle } from "react-bootstrap";
import { Button } from "@mui/material";

function ResetSession() {
  const [userId, setuserId] = useState("");
  return (
    <div style={{ width: "100%", paddingBottom: "255px" }}>
      <Card sx={{ minWidth: 275, boxShadow: "none", width: "50%" }}>
        <CardTitle
          style={{
            fontSize: "20px",
            padding: "10px",
            paddingLeft: "14px",
            color: "#736A6A",
          }}
        >
          <b>ResetSession</b>
        </CardTitle>
        <CardContent style={{ paddingBottom: "6px" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              rowGap: "23px",
              width: "100%",
            }}
          >
            <div>
              <label className="label">
                <b>Enter the User ID</b>
              </label>
              <br />
              <input
                className="input-actions"
                style={{ border: "1px solid #8261B8" }}
                type="text"
                placeholder="Enter the User ID"
                value={userId}
                onChange={(e) => setuserId(e.target.value)}
              />
            </div>

            <div>
              <label>
                <b>Session Type</b>
              </label>
              <br />
              <div
                className="input-actions"
                style={{ border: "1px solid #8261B8"}}
              >
                Web Session
              </div>
            </div>
          </div>
        </CardContent>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            paddingTop: "32px",
            paddingRight: "17px",
            paddingBottom: "16px",
          }}
        >
          <Button
            style={{
              backgroundColor: "#3C8DBC",
              borderRadius: "4px",
              color: "white",
              textTransform: "none",
            }}
          >
            Reset
          </Button>
        </div>
      </Card>
    </div>
  );
}
export default ResetSession;
