import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./NewProfile.css";
import { styled, css } from "@mui/system";
import { Modal} from "@mui/base/Modal";
import { Button, CircularProgress } from "@mui/material";
import Switch from "@mui/material/Switch";
import Select, { SelectChangeEvent } from "@mui/material/Select";
import { MenuItem } from "@mui/material";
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


const StyledBackdrop = styled(Backdrop)`
  z-index: -1;
  position: fixed;
  inset: 0;
  background-color: rgb(0 0 0 / 0.5);
  -webkit-tap-highlight-color: transparent;
`;

function NewProfile({
  newProfile,
  setNewProfile,
  fetchData,
  FetchProfileDetails,
  setFlag,
  setMessage,
}) {
  const [profileName, setProfileName] = useState();
  const [profileDesc, setProfileDesc] = useState("");
  const [loginId, setLoginId] = useState();
  const [policyName, setpolicyName] = useState([]);
  const [policyDetails, setPolicyDetails] = useState([]);
  const [loading, setLoading] = useState();
  const [profileCreateLoader, setProfileCreateLoader] = useState(false);

  let apiResponse;
  let methodName;
  let parameterset = [];

  const FetchProfiles = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getProfileDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res && res.status === "success") {
      setPolicyDetails(res.data.policyDetails);
      setLoading(false);
    }
  };

  const CreateProfile = async () => {
    setProfileCreateLoader(true);
    apiResponse = false;
    methodName = "createProfile";
    if (
      profileName?.length > 0 &&
      profileDesc?.length > 0 &&
      loginId?.length > 0 &&
      policyName?.length > 0
    ) {
      parameterset = [
        {
          parameter: [
            {
              key: "profilename",
              value: profileName,
            },
            {
              key: "profiledesc",
              value: profileDesc,
            },
            {
              key: "policies",
              value: policyName.join(","),
            },
            {
              key: "username",
              value: loginId,
            },
          ],
        },
      ];

      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setMessage("Profile Created Successfully");
        setFlag(true);
        setNewProfile(false);
        FetchProfileDetails();
      }
      setProfileCreateLoader(false);
    }
  };

  const handleChange = (event) => {
    console.log("called");
    const {
      target: { value },
    } = event;
    setpolicyName(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
  };

  useEffect(() => {
    FetchProfiles();
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {/* {isOpen && ( */}
      <Modal className="modal-delete-users"
        open={newProfile}
        slots={{ backdrop: StyledBackdrop }}
        onClose={() => setNewProfile(false)}
      >
        <div className="modal-content" style={{width: "45%",top: "5%"}}>
          <div
            style={{
              borderBottom: "1px solid #C4C4C4",
              width: "97%",
              padding: "7px",
              paddingLeft: "15px",
            }}
          >
            <b>Add Profile</b>
          </div>
          <div className="inner-div-new-profile">
            <form style={{ width: "100%" }}>
              <div style={{ paddingBottom: "3px" }}>
                <label> Enter the Profile Name (*)</label>
              </div>
              <input
                className="input-new-user"
                type="text"
                placeholder="name"
                value={profileName}
                required
                onChange={(e) => setProfileName(e.target.value)}
              />
              <div style={{ paddingBottom: "3px", paddingTop: "18px" }}>
                <label>Enter the Profile Description (*)</label>
              </div>
              <input
                className="input-new-user"
                type="text"
                placeholder="description"
                value={profileDesc}
                required
                onChange={(e) => setProfileDesc(e.target.value)}
              />
              <div style={{ paddingBottom: "3px", paddingTop: "18px" }}>
                <label>Select the Policy Name</label>
              </div>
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
                {loading && !policyDetails?.length > 0 && (
                  <div className="loader-button">
                    <CircularProgress />
                  </div>
                )}

                {!loading &&
                  policyDetails?.map((policy, index) => (
                    <MenuItem
                      key={policy.policyname}
                      value={policy.policyname}
                      // onClick={() => setpolicyName((prev)=>[...prev,policyName])}
                    >
                      {policy.policyname}
                    </MenuItem>
                  ))}
              </Select>
              <div style={{ paddingBottom: "3px", paddingTop: "18px" }}>
                <label> Enter the user Login Id(*)</label>
              </div>
              <input
                className="input-new-user"
                type="email"
                placeholder="login id"
                value={loginId}
                required
                onChange={(e) => setLoginId(e.target.value)}
              />
            </form>
            <div className="button-new-profile">
              <Button
                style={{
                  backgroundColor: "#E0E1E2",
                  color: "black",
                  textTransform: "none",
                  padding: "3px",
                }}
                onClick={() => setModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => CreateProfile()}
                style={{
                  backgroundColor: "#23BB2D",
                  color: "white",
                  textTransform: "none",
                  padding: "3px",
                }}
              >
                {profileCreateLoader ? (
                  <div className="loader-button">
                    <CircularProgress />
                  </div>
                ) : (
                  <span>Create</span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </Modal>
      {/* )} */}
    </div>
  );
}
export default NewProfile;
