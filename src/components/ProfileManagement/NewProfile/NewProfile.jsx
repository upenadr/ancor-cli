import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./NewProfile.css";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button, CircularProgress } from "@mui/material";
import Switch from "@mui/material/Switch";
import Select, { SelectChangeEvent } from '@mui/material/Select';
import {MenuItem } from "@mui/material";
import clsx from "clsx";

const Backdrop = React.forwardRef((props, ref) => {
  const { open, className, ...other } = props;
  return (
    <div
      className={clsx({ "base-Backdrop-open": open }, className)}
      ref={ref}
      {...other}
    />
  );
});

Backdrop.propTypes = {
  className: PropTypes.string.isRequired,
  open: PropTypes.bool,
};

const blue = {
  200: "#99CCFF",
  300: "#66B2FF",
  400: "#3399FF",
  500: "#007FFF",
  600: "#0072E5",
  700: "#0066CC",
};

const grey = {
  50: "#F3F6F9",
  100: "#E5EAF2",
  200: "#DAE2ED",
  300: "#C7D0DD",
  400: "#B0B8C4",
  500: "#9DA8B7",
  600: "#6B7A90",
  700: "#434D5B",
  800: "#303740",
  900: "#1C2025",
};

const Modal = styled(BaseModal)`
  position: relative;
  z-index: 1300;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const StyledBackdrop = styled(Backdrop)`
  z-index: -1;
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.5);
  -webkit-tap-highlight-color: transparent;
`;

const ModalContent = styled("div")(
  ({ theme }) => css`
    font-family: "IBM Plex Sans", sans-serif;
    font-weight: 500;
    text-align: start;
    position: fixed;
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow: hidden;
    background-color: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
    border-radius: 8px;
    border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
    box-shadow: 0 4px 12px
      ${theme.palette.mode === "dark" ? "rgb(0 0 0 / 0.5)" : "rgb(0 0 0 / 0.2)"};
    padding: 189px 242px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 24%;

    & .modal-title {
      margin: 0;
      line-height: 1.5rem;
      margin-bottom: 8px;
    }

    & .modal-description {
      margin: 0;
      line-height: 1.5rem;
      font-weight: 400;
      color: ${theme.palette.mode === "dark" ? grey[400] : grey[800]};
      margin-bottom: 4px;
    }
  `
);
function NewProfile({ newProfile, setNewProfile, fetchData,FetchProfileDetails,setFlag,setMessage }) {
  const [profileName, setProfileName] = useState();
  const [profileDesc, setProfileDesc] = useState("");
  const [loginId, setLoginId] = useState();
  const [policyName, setpolicyName] = useState([]);
  const [policyDetails, setPolicyDetails] = useState([]);
  const [loading, setLoading] = useState();

  let apiResponse;
  let methodName;
  let parameterset = [];

  const FetchPolicies = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getPolicyDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res) {
      setPolicyDetails(res.data.policyDetails);
      setLoading(false);
    }
  };

  const CreateProfile = async () => {
    apiResponse = false;
    methodName = "createProfile";
    if (profileName?.length > 0 && profileDesc?.length>0 && loginId?.length>0 && policyName?.length>0) {
      parameterset = [
        {
            parameter: [
                {
                    key: "profilename",
                    value: profileName
                },
                {
                    key: "profiledesc",
                    value: profileDesc
                },
                {
                    key: "policies",
                    value: policyName.join(",")
                },
                {
                    key: "username",
                    value: loginId
                }
            ]
        },
      ];
 
      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setMessage("Policy Created Successfully");
        setFlag(true);
    setNewProfile(false);
    FetchProfileDetails();
      }
    }
  };

  const handleChange = (event) => {
    console.log("called")
    const {
      target: { value },
    } = event;
    setpolicyName(
      // On autofill we get a stringified value.
      typeof value === 'string' ? value.split(',') : value,
    );
  };


  useEffect(() => {
    FetchPolicies();
  }, []);
  console.log(policyDetails, "policydetails");
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* {isOpen && ( */}
      <Modal
        className="modal"
        open={newProfile}
        slots={{ backdrop: StyledBackdrop }}
        onClose={() => setNewProfile(false)}
      >
        <ModalContent>
        <div className="user-delete">
                  <b>Add Profile</b>
                </div>
          <div className="main-div-new-profile">
            <form style={{ width: "100%" }}>
              <label> Enter the Profile Name (*)</label>
              <br />
              <input
                className="input-new-user"
                type="text"
                placeholder="name"
                value={profileName}
                required
                onChange={(e) => setProfileName(e.target.value)}
                style={{ top: "25px" }}
              />
              <br />
              <br />
              <label>Enter the Profile Description (*)</label>
              <br />
              <input
                className="input-new-user"
                type="text"
                placeholder="description"
                value={profileDesc}
                required
                onChange={(e) => setProfileDesc(e.target.value)}
              />
              <br />
              <br />
              <label>Select the Policy Name</label>
    
              <Select
                MenuProps={{ PaperProps: { style: { height: "20vh" } } }}
                className="select-menu-new-profile"
                labelId="demo-multiple-name-label"
          id="demo-multiple-name"
          multiple
          onChange={handleChange}
          value={policyName}
                size="small"
                style={{ width: "100%" }}
              >
                {(loading && !policyDetails?.length>0) &&(
                   <div
                   style={{
                     position: "absolute",
                     left: "40%",
                     top: "90%",
                   }}
                 >
                   <CircularProgress />
                 </div>
                )}
                
                {!loading && policyDetails?.map((policy, index) => (
                  <MenuItem
                    key={policy.policyname}
                    value={policy.policyname}
                    // onClick={() => setpolicyName((prev)=>[...prev,policyName])}
                  >
                    {policy.policyname}
                  </MenuItem>
                ))}
            
            
              </Select>
              <br />
              <br />
              <label> Enter the user Login Id(*)</label>
              <br />
              <input
                className="input-new-user"
                type="email"
                placeholder="login id"
                value={loginId}
                required
                onChange={(e) => setLoginId(e.target.value)}
              />
              <br />
              <br />

              <div className="button-new-profile">
                <Button
                  style={{
                    backgroundColor: "#E0E1E2",
                    color: "black",
                    textTransform: "none",
                  }}
                  onClick={() => setModalOpen(false)}
                >
                  Cancel
                </Button>
                <Button onClick={()=>CreateProfile()}
                  style={{
                    backgroundColor: "#23BB2D",
                    color: "white",
                    textTransform: "none",
                  }}
                >
                  Create
                </Button>
              </div>
            </form>
          </div>
        </ModalContent>
      </Modal>
      {/* )} */}
    </div>
  );
}
export default NewProfile;
