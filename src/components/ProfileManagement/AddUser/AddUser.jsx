import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./AddUser.css";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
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
    padding: 189px 300px;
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
function AddUser({
  fetchData,
  FetchProfileDetails,
  setFlag,
  setMessage,
  addUser,
  setaddUser,
  profileDetails,
}) {
  let data = {
    loginId: "",
  };
  let apiResponse;
  let methodName;
  let parameterset = [];
  const [profileName, setProfileName] = useState([]);
  const [loginId, setloginId] = useState([data]);

  const CreateProfile = async () => {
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
        setMessage("Policy Created Successfully");
        setFlag(true);
        setNewProfile(false);
        FetchProfileDetails();
      }
    }
  };

  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setProfileName(
      // On autofill we get a stringified value.
      typeof value === "string" ? value.split(",") : value
    );
  };

  const handleAdd = () => {
    if (loginId?.length > 0) {
      setloginId((prev) => [...prev, data]);
    }
  };

  const handleDelete = (index) => {
    if (loginId?.length > 0) {
      const updatedState = loginId?.filter(
        (id, selectIndex) => index !== selectIndex
      );
      setloginId(updatedState);
    }
  };

  const handleInputChange = (value, index) => {
    if (loginId.length > 0) {
      loginId.forEach((item, selectIndex) => {
        if (selectIndex === index) {
          item.loginId = value;
        }
      });
    }
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {console.log(profileDetails,"profiledetails")}
      <Modal
        className="modal"
        open={addUser}
        slots={{ backdrop: StyledBackdrop }}
        onClose={() => setaddUser(false)}
      >
        <ModalContent>
          <div className="user-delete">
            <b>Add User To Profile</b>
          </div>
          <div className="main-div-add-profile">
            <form style={{ width: "100%" }}>
              <div className="profile-name">
                <span style={{ width: "30%" }}>
                  <label>Select the Profile Name</label>
                </span>
                <Select
                  MenuProps={{ PaperProps: { style: { height: "20vh" } } }}
                  className="select-menu-profile"
                  labelId="demo-multiple-name-label"
                  id="demo-multiple-name"
                  multiple
                  onChange={handleChange}
                  value={profileName}
                  size="small"
                  style={{ width: "54%" }}
                >
                  {profileDetails?.map((profile, index) => (
                    <MenuItem
                      key={profile.profileName}
                      value={profile.profileName}
                      // onClick={() => setpolicyName((prev)=>[...prev,policyName])}
                    >
                      {profile.profileName}
                    </MenuItem>
                  ))}
                </Select>
              </div>
              <br />
              <br />
              <br />
              <div className="profile-name-add">
                <span style={{ width: "31%" }}>
                  <label>Enter the login Id (*)</label>
                </span>
                <span style={{ width: "70%" }}>
                  {loginId.map((item, index) => (
                    <div className="profileInputList">
                      <span key={index} style={{ width: "91%" }}>
                        <input
                          className="input-add-user"
                          type="text"
                          placeholder="loginid"
                          value={item.loginId}
                          required
                          onChange={(e) =>
                            handleInputChange(e.target.value, index)
                          }
                        />
                      </span>
                      <span
                        style={{
                          display: "flex",
                          columnGap: "10px",
                          width: "19%",
                        }}
                      >
                        <span>
                          <i
                            className="fa fa-trash"
                            style={{
                              fontSize: "16px",
                              cursor: "pointer",
                              color: "red",
                            }}
                            title="delete Operation"
                            onClick={() => handleDelete(index)}
                          ></i>
                        </span>

                        {index === loginId.length - 1 && (
                          <span>
                            <i
                              onClick={() => handleAdd()}
                              class="fa fa-plus"
                              style={{
                                fontSize: "14px",
                                cursor: "pointer",
                                paddingLeft: "8px",
                              }}
                              title="Add user"
                            ></i>
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </span>
              </div>
            </form>
          </div>
          <div className="button-add-profile">
            <Button
              style={{
                border: "1px solid #23BB2D",
                color: "black",
                textTransform: "none",
                borderRadius: "4px",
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
                borderRadius: "4px",
                padding: "3px",
              }}
            >
              Add
            </Button>
          </div>
        </ModalContent>
      </Modal>
      {/* )} */}
    </div>
  );
}
export default AddUser;
