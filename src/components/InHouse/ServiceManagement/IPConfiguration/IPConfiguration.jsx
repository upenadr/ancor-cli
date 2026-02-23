import React, { useEffect, useState } from "react";
import "./IPConfiguration.css";
import { Button } from "@mui/material";
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import { Select, MenuItem, Menu } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';

function IPConfiguration() {
  const [ip, setIp] = useState("");
  const [subnetMask, setSubnetMask] = useState("");
  const [gateWay, setGateWay] = useState("");
  const [deviceName, setDeviceName] = useState("");
  const[hostInput,setHostInput]=useState("");
  const [value, setValue] = useState('ancorip');

  const handleChange = (event) => {
    setValue(event.target.value);
  };

  const deviceList=["Device A","Device B","Device C","Device D"];

  const label = { inputProps: { 'aria-label': 'Checkbox demo' } };

  return (
    <div style={{ width: "100%" }} className="main-ip">
        <div style={{width:"50%"}}>
      <div
        style={{
          fontSize: "20px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "20px",
        }}
      >
        <b>Update IP</b>
      </div>
      <form className="inner-div-ip">
        <label className="label"><b>Enter the IP</b></label><br/>
        <input
          className="input-ip"
          type="text"
          placeholder="Enter the IP"
          value={ip}
          onChange={(e) => setIp(e.target.value)}
        /><br/>
         <label><b>Enter the Subnet Mask</b></label><br/>
        <input
          className="input-ip"
          type="text"
          placeholder="Enter the Subnet Mask"
          value={subnetMask}
          onChange={(e) => setSubnetMask(e.target.value)}
        /><br/>
     <label><b>Enter the Gateway</b></label><br/>
        <input
           className="input-ip"
          type="text"
          placeholder="Enter the Gateway"
          value={gateWay}
          onChange={(e) => setGateWay(e.target.value)}
        /><br/>
        {/*should be a dropdown */}
        <FormControl sx={{ m: 1, width: "97%",margin:0 }} className="form-control">
            <label style={{ color: "black", fontSize: "15px"}}>
              <b>Select the Network Device Name</b>
            </label>
            <Select
              size="small"
              MenuProps={{
                PaperProps: { style: { height: "20vh" } },
              }}
              value={deviceName}
              label="Select the Device Name"
            >
              {deviceList?.map((item, index) => (
                <MenuItem
                  key={item}
                  value={item}
                  onClick={() => setDeviceName(item)}
                >
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
      </form>
      <div
        style={{
          display: "flex",
          alignItems:"center",
          paddingTop: "21px",
          paddingRight: "25px",
        }}
      >
        <Button
          style={{
            backgroundColor: "#3C8DBC",
            borderRadius: "4px",
            color: "white",
            textTransform: "none",
            width:"93%"
          }}
        >
          Update
        </Button>
      </div>
      </div>
      <div style={{width:"48%",display:"flex",flexDirection:"column",rowGap:"66px"}}>
      <div style={{width:"100%"}}>
      <div
        style={{
          fontSize: "20px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "13px",
          paddingLeft:"24px"
        }}
      >
        <b>Set HostName/HostIP</b>
      </div>
      <div style={{paddingLeft:"24px"}}>
      <FormControl>
      <RadioGroup
        aria-labelledby="demo-controlled-radio-buttons-group"
        name="controlled-radio-buttons-group"
        value={value}
        onChange={handleChange}
      >
        <FormControlLabel className="radio-btn" value="ancorip"  control={<Radio />} label="Ancor IP" />
        <FormControlLabel className="radio-btn" value="ancorname"  control={<Radio />} label="Ancor Name" />
      </RadioGroup>
    </FormControl>
    <div style={{paddingTop:"13px"}}>
    <input
          className="input-route"
          style={{width:"92%",padding:"11px"}}
          type="text"
          placeholder="Enter the HostName/IP"
          value={hostInput}
          onChange={(e) => setHostInput(e.target.value)}
        /></div>
        <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          paddingTop: "21px",
          paddingRight: "3px",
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
          Set
        </Button>
      </div>
    </div>
      </div>
      <div style={{width:"100%"}}>
      <div
        style={{
          fontSize: "20px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "13px",
          paddingLeft:"24px"
        }}
      >
        <b>Set Agent URL</b>
      </div>
      <div style={{paddingLeft:"24px"}}>
    <input
          className="input-route"
          style={{width:"92%",padding:"11px"}}
          type="text"
          placeholder="Enter the URL"
          value={hostInput}
          onChange={(e) => setHostInput(e.target.value)}
        />
             <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          paddingTop: "21px",
          paddingRight: "3px",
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
          Set
        </Button>
        </div>
      </div>
      </div>
      </div>
    </div>
  );
}
export default IPConfiguration;
