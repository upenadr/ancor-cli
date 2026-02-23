import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";
import { Select, MenuItem, Menu } from "@mui/material";
import FormControl from "@mui/material/FormControl";

function Proxy() {
  const proxyList = [
    "Proxy Server",
    "Proxy Server Port",
    "Proxy Server User",
    "Proxy Server Password",
  ];
  const [proxyType, setProxyType] = useState("");
  const[netAddress,setNetAddress]=useState("");
  return (
    <div style={{ width: "100%",paddingBottom:"302px" }}>
      <div
        style={{
          fontSize: "20px",
          paddingLeft: "11px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "20px",
        }}
      >
        <b>Add Proxy</b>
      </div>
      <div
        style={{
          fontSize: "16px",
          paddingLeft: "9px",
          color: "rgb(115, 106, 106)",
          paddingBottom: "20px",
        }}
      >
        Select the type of Proxy you want to add and enter the corresponding
        value
      </div>
      <div className="main-div-input" style={{ alignItems: "center" }}>
        <div style={{ width: "33%" }}>
          <FormControl sx={{ m: 1, width: "97%" }}>
            <label style={{ color: "rgb(115, 106, 106)", fontSize: "14px"}}>
              Select the Proxy Type
            </label>
            <Select
              autoFocus
              size="small"
              MenuProps={{
                PaperProps: { style: { height: "20vh" } },
              }}
              value={proxyType}
              label="Select the type of Proxy"
            >
              {proxyList?.map((item, index) => (
                <MenuItem
                  key={item}
                  value={item}
                  onClick={() => setProxyType(item)}
                >
                  {item}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </div>
        <div style={{ width: "33%", paddingTop: "20px" }}>
          <input
            className="input-route"
            style={{ width: "90%", padding: "12px" }}
            type="text"
            placeholder="Enter the proxy server address"
            value={netAddress}
            onChange={(e) => setNetAddress(e.target.value)}
          />
        </div>
        <div style={{ paddingTop: "20px",paddingLeft:"10px" }}>
          <Button
            style={{
              backgroundColor: "#3C8DBC",
              borderRadius: "4px",
              color: "white",
              textTransform: "none",
            }}
          >
            Add
          </Button>
        </div>
      </div>
    </div>
  );
}
export default Proxy;
