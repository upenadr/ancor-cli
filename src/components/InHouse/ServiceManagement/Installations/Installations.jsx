import React, { useEffect, useState, useRef } from "react";
import "./Installations.css";
import { Button } from "@mui/material";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Chip from "@mui/material/Chip";
import { CardTitle } from "react-bootstrap";
import UploadFileIcon from "@mui/icons-material/UploadFile";
import FormControl from "@mui/material/FormControl";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

function Installations() {
  const [selectedFile, setSelectedFile] = useState(null);
  const fileInputRef = useRef(null);
  const [value, setValue] = useState('key');

  const handleClick = () => {
    fileInputRef.current.click(); // Simulate click on hidden input
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
  };
  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        rowGap: "50px",
        paddingBottom: "68px",
        width: "100%",
      }}
    >
      <Card sx={{ minWidth: 275, width: "100%", boxShadow: "none" }}>
        <CardTitle
          className="card-title-autosetup"
          style={{ fontSize: "20px", paddingLeft: "17px" }}
        >
          <b>Install Server Key/Server Certificate</b>
        </CardTitle>
        <CardContent style={{ paddingTop: "0px" }}>
          <div style={{ paddingTop: "20px" }}>
          <FormControl>
      <RadioGroup
        aria-labelledby="demo-controlled-radio-buttons-group"
        name="controlled-radio-buttons-group"
        value={value}
        onChange={handleChange}
      >
        <FormControlLabel className="radio-btn" value="key"  control={<Radio />} label="Server Key" />
        <FormControlLabel className="radio-btn" value="certificate"  control={<Radio />} label="Server Certificate" />
      </RadioGroup>
    </FormControl>
            <div
              style={{
                paddingTop: "94px",
                width: "72%",
                paddingLeft: "124px",
              }}
            >
              <div className="file-upload-win">
                <UploadFileIcon
                  style={{ color: "rgb(166 169 176)", paddingTop: "30px",fontSize:"40px" }}
                />
                <div style={{ color: "#737373",padding: "10px",paddingBottom:"5px"}}>
                  <b>Drag and Drop the File to Upload</b>
                </div>
<div style={{color: "#737373",fontSize:"12px"}}>Supported format: .txt,.PNG</div>
                <div
                 className="div-btn"
                >
                  <Button className="btn-upload"
                    onClick={handleClick}
                  >
                    <i class="fa fa-file-text-o" aria-hidden="true"></i>
                    <span>
                      {selectedFile? selectedFile.name : "Upload"}
                    </span>
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    onChange={handleFileChange}
                    style={{ display: "none" }}
                  />
                  {/* {selectedFile && <p>Selected: {selectedFile.name}</p>} */}
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
      {/* <Card sx={{ minWidth: 275, width: "100%", boxShadow: "none" }}>
        <CardTitle
          className="card-title-autosetup"
          style={{ fontSize: "20px", paddingLeft: "17px" }}
        >
          <b>Install Server Certificate</b>
        </CardTitle>
        <CardContent style={{ paddingTop: "0px" }}>
          <div style={{ paddingTop: "20px" }}>
            <div
              style={{
                paddingTop: "10px",
                width: "72%",
                paddingTop: "10px",
              }}
            >
              <div style={{ width: "60%", color: "rgb(25 168 156)" }}>
                Enter the absolute file path to server private key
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
                    border: "1px solid rgb(25 168 156)",
                    borderRadius: "4px",
                    width: "67%",
                  }}
                  placeholder="Enter the absolute path"
                  type="text"
                />
                <Button
                  // onClick={() => PackageBuild()}
                  style={{
                    //   backgroundColor: "#3C8DBC",
                    border: "1px solid #3C8DBC",
                    borderRadius: "4px",
                    color: "rgb(25 168 156)",
                    textTransform: "none",
                  }}
                >
                  Install Certificate
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card> */}
    </div>
  );
}
export default Installations;
