import React, { useEffect, useState } from "react";
import "./AutoSetup.css";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { Button } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import { CardTitle } from "react-bootstrap";

function AutoSetup() {
  return (
    <div className="container-autosetup">
      <Card sx={{ minWidth: 275, boxShadow: "none" }}>
        <CardTitle className="card-title-autosetup">
          <b>AutoSetUp</b>
        </CardTitle>
        <CardContent style={{ paddingBottom: "16px" }}>
          <FormControl>
            <FormLabel id="demo-radio-buttons-group-label">
              Would you like to perform Full Sync as a part of initial setup
              procedure?{" "}
            </FormLabel>
            <RadioGroup
              aria-labelledby="demo-radio-buttons-group-label"
              defaultValue="Yes"
              name="radio-buttons-group"
            >
              <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
              <FormControlLabel value="No" control={<Radio />} label="No" />
            </RadioGroup>
          </FormControl>
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              paddingTop: "59px",
            }}
          >
            <Button className="btn-autosetup">AutoSetUp</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
export default AutoSetup;
