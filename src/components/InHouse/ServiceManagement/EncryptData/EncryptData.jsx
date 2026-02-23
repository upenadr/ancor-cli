import React, { useEffect, useState } from "react";
import "./EncryptData.css";
import { Button } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { CardTitle } from "react-bootstrap";

function EncryptData() {
    const [encryptText, setEncryptText] = useState("");
    const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="container-autosetup" style={{paddingBottom: "399px"}}>
      <Card sx={{ minWidth: 275, width: "66%", boxShadow: "none" }}>
        <CardTitle className="card-title-autosetup">
          <b>Encrypt Data</b>
        </CardTitle>
        <CardContent>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              paddingTop: "20px",
            }}
          >
            <div style={{ width: "83%" }}>
              <input
                className="input-actions"
                style={{border:"1px solid #8261B8",width: "90%"}}
                placeholder="Enter the text to Encrypt"
                value={encryptText}
                onChange={(e) => setEncryptText(e.target.value)}
              />
            </div>
            <Button className="btn-encrypt" style={{borderRadius:"4px"}}>
              {!showPassword ? (
                <i
                  class="fa fa-eye-slash"
                  style={{
                    fontSize: "25px",
                    color: "white",
                    cursor: "pointer",
                  }}
                  onClick={() => setShowPassword(true)}
                ></i>
              ) : (
                <i
                  class="fa fa-eye"
                  style={{
                    cursor: "pointer",
                    color: "white",
                    fontSize: "25px",
                  }}
                  onClick={() => setShowPassword(false)}
                ></i>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default EncryptData;
