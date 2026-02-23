import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import "./AddUser.css";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button, CircularProgress, Tooltip } from "@mui/material";
import Select from "@mui/material/Select";
import { MenuItem } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import clsx from "clsx";
import UserTypeContext from "../../../../context/UserTypeContext";
import { userActions } from "../../../../Config/ConfigService";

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
    width: 40%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 5%;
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
  profileUser,
  selectedProfileName,
  profileName,
  twoProfiles,
  remProfiles,
  setShowFlag,
  showFlag,
}) {
  let apiResponse;
  let methodName;
  let parameterset = [];

  const [selectedId, setSelectedId] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showOthers, setShowOthers] = useState(false);
  const [otherProfiles, setOtherProfiles] = useState([]);
  const { sessionId, allIds } = useContext(UserTypeContext);

  const AddUserToProfile = async () => {
    let result;
    let messages=[];
    let resultData;
    let data;
    setLoading(true);
    var dt = [];
    if (profileName?.length > 0) {
      profileName.map((item) => dt.push(item.name));
    } else {
      dt.push(selectedProfileName.name);
    }

    methodName = profileUser.isAdd
      ? "addUsertoProfile"
      : "removeUserFromProfile";
    parameterset = [
      {
        parameter: [
          {
            key: "profilename",
            values: dt,
          },
          {
            key: "loginid",
            values: selectedId,
          },
        ],
      },
    ];
    const request = {
      request: {
        method: methodName,
        parameters: {
          parameterset: parameterset,
        },
      },
    };

    if (sessionId?.length>0) {
      result = await userActions(request, sessionId);
      if (result && profileUser?.isAdd) {
        resultData = result?.data?.addUserToProfile;
      } else if (result && profileUser?.isDelete) {
        resultData = result?.data?.removeUserFromProfile;
      }
      if (Array.isArray(resultData)) {
        resultData.forEach((item) => {
          if (item.status === "success") {
            data={"status":"success","message":item.reason}
            messages.push(data);
          } else if (item.status === "fail") {
            data={"status":"fail","message":item.reason}
            messages.push(data);
          }
        });
       
        setMessage(messages);
        setLoading(false);
        // setaddUser(false);
      }
    }
  };
  const handleChange = (event) => {
    const {
      target: { value },
    } = event;
    setSelectedId(typeof value === "string" ? value.split(",") : value);
  };
  const Display = () => {
    let groups = [];
    for (let i = 0; i < remProfiles?.length; i += 2) {
      groups.push(remProfiles.slice(i, i + 2));
    }
    console.log(groups, "groups");
    if (groups?.length > 0) setOtherProfiles(groups);
    setShowOthers(true);
  };

  console.log(selectedId, "selectedId");

  return (
    <div style={{ position: "relative", width: "100%" }}>
      <Modal
        open={addUser}
        slots={{ backdrop: StyledBackdrop }}
        onClose={() => setaddUser(false)}
      >
        <ModalContent>
          <div
            style={{
              borderBottom: "1px solid #C4C4C4",
              width: "97%",
              padding: "7px",
              paddingLeft: "15px",
            }}
          >
            <b>
              {profileUser?.isAdd
                ? "Add User to Profile"
                : "Delete User from Profile"}
            </b>
          </div>
          <div className="outer-div-prfle">
            <form style={{ width: "100%" }}>
              <div className="profile-name">
                <div style={{ width: "26%" }}>
                  <label>Selected profile</label>
                </div>
                {selectedProfileName.name && !profileName.length > 0 ? (
                  <Tooltip title={selectedProfileName.desc}>
                    <div style={{ cursor: "pointer" }}>
                      {selectedProfileName.name}
                    </div>
                  </Tooltip>
                ) : (
                  <>
                    {profileName?.length > 2 ? (
                      <>
                        {twoProfiles?.map((item, index) => (
                          <div
                            style={{ display: "flex", columnGap: "2px" }}
                            key={item.name}
                          >
                            <Tooltip title={item.desc}>
                              <span style={{ cursor: "pointer" }}>
                                {item.name}
                              </span>
                            </Tooltip>
                            {index < profileName.length - 1 && <span>,</span>}
                          </div>
                        ))}

                        {remProfiles.map((item, index) => (
                          <>
                            {index < 1 && !showOthers && (
                              <span
                                className="hidden-names"
                                onClick={() => Display()}
                              >
                                +{remProfiles.length}more
                              </span>
                            )}
                          </>
                        ))}
                      </>
                    ) : (
                      <>
                        {profileName?.length === 1 ? (
                          <Tooltip title={profileName[0].desc}>
                            <div style={{ cursor: "pointer" }}>
                              {profileName[0].name}
                            </div>
                          </Tooltip>
                        ) : (
                          <>
                            {profileName.map((item, index) => (
                              <div
                                style={{ display: "flex", columnGap: "2px" }}
                                key={item.name}
                              >
                                <Tooltip title={item.desc}>
                                  <span style={{ cursor: "pointer" }}>
                                    {item.name}
                                  </span>
                                </Tooltip>
                                {index < profileName.length - 1 && (
                                  <span>,</span>
                                )}
                              </div>
                            ))}
                          </>
                        )}
                      </>
                    )}
                  </>
                )}
              </div>
              <div className="other-profiles">
                {showOthers &&
                  otherProfiles?.map((groups, index) => (
                    <div
                      style={{
                        display: "flex",
                        columnGap: "2px",
                        paddingLeft: "153px",
                        paddingTop: "5px",
                      }}
                    >
                      {groups?.map((item, index) => (
                        <div key={item.name}>
                          <Tooltip title={item.desc}>
                            <span style={{ cursor: "pointer" }}>
                              {item.name}
                            </span>
                          </Tooltip>
                          {index < otherProfiles.length - 1 && <span>,</span>}
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
              {showOthers && (
                <div
                  className="hidden-names"
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    alignItems: "center",
                  }}
                  onClick={() => setShowOthers(false)}
                >
                  <KeyboardArrowUpIcon />
                  <span>show less</span>
                </div>
              )}

              <div className="profile-name-add">
                <div style={{ width: "21%" }}>
                  <label>Select the login Id</label>
                </div>
                <Select
                  MenuProps={{ PaperProps: { style: { height: "20vh" } } }}
                  className="select-menu-profile"
                  labelId="demo-multiple-name-label"
                  id="demo-multiple-name"
                  onChange={handleChange}
                  value={selectedId}
                  size="small"
                  style={{ width: "53%" }}
                  multiple
                >
                  {allIds?.length > 0 ? (
                    allIds.map((item, index) => (
                      <MenuItem
                        key={item}
                        value={item}
                        onClick={() => setSelectedId((prev) => [...prev, item])}
                      >
                        {item}
                      </MenuItem>
                    ))
                  ) : (
                    <MenuItem>
                      <div style={{ display: "flex", alignItems: "center" }}>
                        <CircularProgress />
                      </div>
                    </MenuItem>
                  )}
                </Select>
              </div>
            </form>
          </div>
          <div className="button-add-profile">
            <Button
              style={{
                border: profileUser.isAdd
                  ? "1px solid #23BB2D"
                  : "1px solid #DB2828",
                color: "black",
                textTransform: "none",
                borderRadius: "4px",
                padding: "3px",
              }}
              onClick={() => setaddUser(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => AddUserToProfile()}
              style={{
                backgroundColor: profileUser.isAdd ? "#23BB2D" : "#DB2828",
                color: "white",
                textTransform: "none",
                borderRadius: "4px",
                padding: "3px",
              }}
            >
              {loading ? (
                <div className="loader-button">
                  <CircularProgress />
                </div>
              ) : (
                <>{profileUser.isAdd ? "Add" : "Delete"}</>
              )}
            </Button>
          </div>
        </ModalContent>
      </Modal>
      {/* )} */}
    </div>
  );
}
export default AddUser;
