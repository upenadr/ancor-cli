import React, { useEffect, useState } from "react";
import "./Routes.css";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import {
  Stepper,
  Step,
  StepLabel,
  Button,
  Typography,
  TextField,
  FormControl,
  FormHelperText,
  Select,
  MenuItem,
  Box,
} from "@mui/material";
import { CircularProgress } from "@mui/material";

function Routes({ fetchData }) {
  const [device, setDevice] = useState([]);
  const [selectedDevice, setSelectedDevice] = useState("");
  const [deleteRoute, setDeleteRoute] = useState("");
  const [isValidIp, setIsValidIp] = useState(true);
  const [loading, setLoading] = useState(false);
  const [ipAddress, setIpAddress] = useState('');
  const [gatewayAddress, setGatewayAddress] = useState('');
  const [isValidGateway, setIsValidGateway] = useState(true);
  const [isGateway, setIsGateway] = useState(false);
  const [showIpHelperText, setShowIpHelperText] = useState(false);
  const [showGatewayHelperText, setShowGatewayHelperText] = useState(false);
  let methodName;
  let parameterset = [];
  let apiResponse;

  const FetchDevice = async () => {
    apiResponse = true;
    methodName = "getDeviceName";
    setLoading(true);
    const res = await fetchData(methodName, parameterset, apiResponse);
    // setLoading(true);
    if (res) {
      setDevice(res.data.devicename);
      setLoading(false);
    }
  };
  const handleInputChange = (event) => {
    const value = event.target.value;
    setIpAddress(value);
    const isValid = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(value);
    setIsValidIp(isValid);
  };

  const handleGatewayChange = (event) => {
    const value = event.target.value;
    setGatewayAddress(value);
    const isValidGateway = /^(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/.test(value);
    setIsValidGateway(isValidGateway);
    setIsGateway(isValidGateway);
  };
  useEffect(() => {
    FetchDevice();
  }, []);

  return (
    <div style={{ width: "100%", paddingBottom: "80px" }}>
      <div
        style={{
          fontSize: "20px",
          paddingLeft: "5px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "20px",
        }}
      >
        <b>Add Route</b>
      </div>
      <div>
          <label>Select device name</label>
        </div>
      <div className="main-div-input">
      <TextField
      autoFocus
      className="text-field"
      error={!isValidIp}
       id="outlined-error-helper-text-ipaddress"
       label="Enter the network address"
      defaultValue={ipAddress}
      onFocus={()=>setShowIpHelperText(true)}
      onBlur={() => {setShowIpHelperText(false)}}
      helperText={showIpHelperText && (isValidIp ? 'Valid IP address' : 'Incorrect IP address format')}
      onChange={handleInputChange}
    />
      <TextField
         className="text-field"
        error={!isValidGateway}
        id="outlined-error-helper-text-gateway"
        label="Enter the gateway address"
        defaultValue={gatewayAddress}
        onFocus={()=>setShowGatewayHelperText(true)}
        onBlur={() => setShowGatewayHelperText(false)}
        helperText={showGatewayHelperText && (isValidGateway ? (isGateway ? 'Valid gateway address' : 'Not a recognized gateway') : 'Incorrect gateway address format')}
        onChange={handleGatewayChange}
      />
     <div style={{width:"100%"}}>
        <Select
          size="small"
          MenuProps={{
            PaperProps: { style: { height: "20vh", padding: "5.5px" } },
          }}
          style={{width:"70%",padding:"5px"}}
          value={selectedDevice}
        >
          {device?.map((item, index) => (
            <MenuItem
              key={item}
              value={item}
              onClick={() => setSelectedDevice(item)}
            >
              {item}
            </MenuItem>
          ))}
        </Select>
        </div>
      </div>

      <div
        className="btn-add"
      >
        <Button
        >
          Add
        </Button>
      </div>
      <div style={{ paddingTop: "21px", width: "100%" }}>
        <div
          style={{
            fontSize: "20px",
            paddingLeft: "5px",
            color: "rgb(115, 106, 106)",
            paddingBottom: "20px",
          }}
        >
          <b>Delete Route</b>
        </div>
        <div style={{ paddingBottom: "5px" }}>
          <label style={{ fontSize: "13px", paddingLeft: "4px" }}>
            <b>Enter the Network Address</b>
          </label>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-start",
            columnGap: "30px",
          }}
        >
          <TextField
            className="input-route"
            style={{ width: "53%" }}
            type="text"
            placeholder="enter the network address"
            value={deleteRoute}
            onChange={(e) => setDeleteRoute(e.target.value)}
          />
          <Button
            // onClick={handleDelete}
            style={{
              backgroundColor: "#D32F2F",
              borderRadius: "4px",
              color: "white",
              textTransform: "none",
              minWidth: "72px",
            }}
          >
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
export default Routes;
