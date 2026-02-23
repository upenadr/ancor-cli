import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
  CircularProgress,
} from "@mui/material";
import { Select, MenuItem } from "@mui/material";
import ErrorIcon from '@mui/icons-material/Error';
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import PropTypes from "prop-types";
import { styled, css } from "@mui/system";
import Button from "@mui/material/Button";
import Tooltip from "@mui/material/Tooltip";
import { Modal as BaseModal } from "@mui/base/Modal";
import Menu from "@mui/material/Menu";
import "./ProfileManagement.css";
import clsx from "clsx";
import NewProfile from "../ProfileManagement/NewProfile/NewProfile";
import AddUser from "./AddUser/AddUser";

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
    padding: 183px 221px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;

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

function ProfileManagement({ fetchData, setMessage, setFlag }) {
  const [loading, setLoading] = useState(false);
  const [newProfile, setNewProfile] = useState(false);
  const [profileDetails, setProfileDetails] = useState([]);
  const [deleteProfile, setDeleteProfile] = useState(false);
  const [showPassword, setshowPassword] = useState(false);
  const [password, setPassword] = useState(false);
  const [selectedProfiles, setSelectedProfiles] = useState([]);
  const [profileName, setProfileName] = useState([]);
  const [anchorElMenu, setAnchorElMenu] = useState();
  const[addUser,setaddUser]=useState(false);
  let count = 0;
  const [manualtrigger, setManualTrigger] = useState(count);
  let MenuRef = useRef(null);
  

  let apiResponse;
  let methodName;
  let parameterset = [];

  const FetchProfileDetails = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getProfileDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res) {
      setProfileDetails(res.data.profileDetails);
      setLoading(false);
    }
  };
  const handleCheckboxChange = (id, event, name) => {
    setSelectedProfiles((prevSelectedRows) => {
      if (prevSelectedRows.includes(id)) {
        return prevSelectedRows.filter((rowId) => rowId !== id);
      } else {
        return [...prevSelectedRows, id];
      }
    });
    setProfileName((prevName) => {
      if (prevName.includes(name)) {
        return prevName?.filter((pName) => pName !== name);
      } else {
        return [...prevName, name];
      }
    });
  };
  const handleSelectAllClick = (event) => {
    if (selectedProfiles.length === profileDetails?.length) {
      setSelectedProfiles([]);
      setProfileName([]);
    } else {
      setSelectedProfiles(profileDetails.map((row) => row["Profile ID"]));
      setProfileName(profileDetails.map((row) => row["Profile Name"]));
    }
  };

  const handleMenuClick = () => {
    setAnchorElMenu(MenuRef.current);
  };
  useEffect(() => {
    FetchProfileDetails();
  }, []);
  useEffect(() => {
    if (manualtrigger) {
      setAnchorElMenu(MenuRef.current);
    }
  }, [manualtrigger]);

  const openMenu = Boolean(anchorElMenu);
  const menuId = openMenu ? "basic-menu" : undefined;

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {loading ? (
        <div style={{ position: "absolute", left: "50%", top: "300px" }}>
          <CircularProgress />
        </div>
      ) : (
        <div className="container">
          <div className="new-user" title="add profile">
            <div style={{ color: "#6F6F6F" }}>
              <div style={{ fontWeight: 700, fontSize: "24px" }}>
                Profile Management
              </div>
              <div style={{ fontSize: "14px" }}>Manage user profiles</div>
            </div>

            <div>
              <div
                style={{
                  display: "flex",
                  columnGap: "5px",
                  alignItems: "center",
                }}
                onClick={() => setNewProfile(true)}
              >
                <i
                  class="fa fa-plus-square"
                  style={{ color: "#54A1DB", fontSize: "15px" }}
                ></i>

                <span className="newuser_icon">
                  <b>New Profile</b>
                </span>
              </div>
            </div>
          </div>
          <div className="menu-search-container">
            {selectedProfiles?.length > 0 && (
              <span style={{ width: "30%" }}>
                <Button
                  id={menuId}
                  ref={MenuRef}
                  onClick={handleMenuClick}
                  aria-controls={openMenu ? "basic-menu" : undefined}
                  aria-haspopup="true"
                  aria-expanded={openMenu ? "true" : undefined}
                >
                  <div style={{ display: "flex", columnGap: "5px" }}>
                    <span>Actions</span>
                    <span>
                      <i className="fa fa-caret-down"></i>
                    </span>
                  </div>
                </Button>

                <Menu
                  open={openMenu}
                  id={menuId}
                  anchorEl={anchorElMenu}
                  onClose={() => setAnchorElMenu(null)}
                  MenuListProps={{
                    "aria-labelledby": "basic-button",
                  }}
                  className="menu-actions"
                >
                  <MenuItem className="menu-item-users">
                    {" "}
                    <i
                      className="fa fa-trash"
                      onClick={() => setDeleteProfile(true)}
                      id="icon-table"
                      style={{ color: "red", fontSize: "14px" }}
                    ></i>
                  </MenuItem>
                  <MenuItem className="menu-item-users">
                    {" "}
                    <PersonAddIcon
                      style={{
                        color: "#838383",
                        fontSize: "21px",
                        cursor: "pointer",
                      }}
                    />
                  </MenuItem>
                  <MenuItem className="menu-item-users">
                    {" "}
                    <PersonRemoveIcon
                      style={{
                        color: "#838383",
                        fontSize: "21px",
                        cursor: "pointer",
                      }}
                    />
                  </MenuItem>
                </Menu>
              </span>
            )}

            <span className="search-field">
              <span style={{ padding: "5px" }}>Search:</span>
              <span>
                <input type="text"></input>
              </span>
            </span>
          </div>
          {profileDetails?.length > 0 && profileDetails!==undefined && (
            <TableContainer
              className="table-container-policy"
              component={Paper}
            >
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow style={{ background: "#F9F9F9" }}>
                    <TableCell className="checkbox">
                      <Checkbox
                        indeterminate={
                          selectedProfiles.length > 0 &&
                          selectedProfiles.length < profileDetails.length
                        }
                        checked={
                          selectedProfiles.length === profileDetails.length
                        }
                        onChange={(event) => {
                          setManualTrigger((count) => count + 1),
                            handleSelectAllClick(event);
                        }}
                      />
                    </TableCell>
                    <TableCell
                      className="table-cell-profile"
                      style={{ width: "20%" }}
                    >
                      <b>Profile Id</b>
                    </TableCell>
                    <TableCell
                      className="table-cell-policy"
                      style={{ width: "20%" }}
                    >
                      <b>Profile Name</b>
                    </TableCell>

                    <TableCell className="table-cell-policy">
                      <b>Profile Description</b>
                    </TableCell>
                    <TableCell
                      className="table-cell-policy"
                      style={{ width: "10%" }}
                    >
                      <b>Profile Details</b>
                    </TableCell>

                    <TableCell
                      className="table-cell-policy"
                      style={{ width: "12%" }}
                    >
                      <b>Actions</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {profileDetails?.map((row, rowIndex) => (
                    <TableRow
                      key={row["Profile ID"]}
                      style={
                        rowIndex % 2
                          ? { background: "#F9F9F9" }
                          : { background: "white" }
                      }
                    >
                      <TableCell className="checkbox">
                        <Checkbox
                          checked={selectedProfiles.includes(row["Profile ID"])}
                          onChange={(event) => {
                            setManualTrigger((count) => count + 1),
                              handleCheckboxChange(
                                row["Profile ID"],
                                event,
                                row["Profile Name"]
                              );
                          }}
                        />
                      </TableCell>
                      <TableCell className="table-cell-profile">
                        {row["Profile ID"]}
                      </TableCell>
                      <TableCell className="table-cell-profile">
                        {row["Profile Name"]}
                      </TableCell>
                      <TableCell className="table-cell-profile">
                        {row["Profile Description"]}
                      </TableCell>
                      <TableCell
                        className="table-cell-policy-head"
                        style={{
                          borderRight: "1px solid lightgrey",
                          color: "#2185D0",
                        }}
                      >
                        <i
                          class="fa fa-info-circle"
                          style={{
                            color: "#2185D0",

                            cursor: "pointer",
                          }}
                        ></i>
                      </TableCell>
                      <TableCell className="table-cell-profile">
                        <div className="profile-actions">
                          {/* <span
                        style={{
                          borderRadius: "2px",
                          backgroundColor: "#21BA45",
                          color: "white",
                          fontSize: "9px",
                          padding: "2px",
                          cursor: "pointer",
                        }}
                        >
                        Enabled
                      </span> */}
                          <Tooltip title="delete profile">
                            <i
                              className="fa fa-trash"
                              onClick={() => {setDeleteProfile(true),setProfileName([row["Profile Name"]])}}
                              id="icon-table"
                              style={{ color: "red", fontSize: "14px" }}
                            ></i>
                          </Tooltip>
                          <Tooltip title="add user">
                            <PersonAddIcon
                              style={{
                                color: "#838383",
                                fontSize: "21px",
                                cursor: "pointer",
                              }}
                              onClick={()=>setaddUser(true)}
                            />
                          </Tooltip>
                          <Tooltip title="remove user">
                            <PersonRemoveIcon
                              style={{
                                color: "#838383",
                                fontSize: "21px",
                                cursor: "pointer",
                              }}
                            />
                          </Tooltip>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
          {/* {deleteProfile &&( */}
          <Modal
            open={deleteProfile}
            slots={{ backdrop: StyledBackdrop }}
            onClose={() => {
              setDeleteProfile(false);
            }}
          >
            <ModalContent>
              <div className="user-delete">
                <b>Delete Profile</b>
              </div>
              <div className="delete-main">
              <div style={{ fontSize: "16px" }}>
                    <b>Are you sure?</b>
                  </div>
                  <div style={{ paddingTop: "9px" }}>
                    {profileName?.length==1?
                    "You are about to delete this profile,this action cannot be undone:":
                    "You are about to delete these profiles,this action cannot be undone:"}
                  </div>
             
                  <div className="delete">
                {profileName.length > 0 &&
                  profileName.map((name) => <div className="delete-icon"  key={name}>
                    <ErrorIcon
                        style={{
                          color: "red",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      />
                    <span >
                    {name}</span>
                    </div>)}
              </div>
                <div style={{ position: "absolute", top: "160px" }}>
                  <div style={{ paddingBottom: "10px" }}>
                    {profileName?.length === 1
                      ? "Please enter your password to delete the selected profile"
                      : "Please enter your password to delete the selected profiles"}
                  </div>
                  <form style={{ width: "100%" }}>
                    <label>Enter Your Password(*)</label>
                    <br />
                    <div
                      style={{
                        display: "flex",
                        columnGap: "30px",
                        border: "1px solid #C4C4C4",
                        borderRadius: "2px",
                        alignItems: "center",
                        justifyContent: "flex-end",
                        position: "relative",
                        padding: "5px",
                      }}
                    >
                      <input
                        className="input-password"
                        type={showPassword ? "text" : "password"}
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                      />
                      {showPassword ? (
                        <i
                          class="fa fa-eye"
                          style={{ cursor: "pointer" }}
                          onClick={() => setshowPassword(false)}
                        ></i>
                      ) : (
                        <i
                          class="fa fa-eye-slash"
                          style={{ cursor: "pointer" }}
                          onClick={() => setshowPassword(true)}
                        ></i>
                      )}
                    </div>
                  </form>
                </div>
                <div className="button">
                  <Button
                    style={{
                      border: "1px solid red",
                      color: "black",
                      textTransform: "none",
                      borderRadius:"4px",padding:"3px"
                    }}
                    onClick={() => setIsOpen(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => {
                      DeleteUser();
                    }}
                    style={{
                      backgroundColor: "#DB2828",
                      color: "white",
                      textTransform: "none",
                      borderRadius:"4px",padding:"3px"
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            </ModalContent>
          </Modal>

      
          {newProfile && (
            <NewProfile
             newProfile={newProfile}
             setNewProfile={setNewProfile}
             fetchData={fetchData}
             FetchProfileDetails={FetchProfileDetails}
             setFlag={setFlag}
             setMessage={setMessage}

            />
          )}
          {addUser && (
            <AddUser
             addUser={addUser}
             setaddUser={setaddUser}
             fetchData={fetchData}
             FetchProfileDetails={FetchProfileDetails}
             profileDetails={profileDetails}
             setFlag={setFlag}
             setMessage={setMessage}

            />
          )}
        </div>
      )}
    </div>
  );
}
export default ProfileManagement;
