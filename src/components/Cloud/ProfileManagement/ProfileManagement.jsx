import React, { useState, useEffect, useRef, useContext } from "react";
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
import {
  userActions,
  getSession,
  userLogin,
  userLogout,
} from "../../../Config/ConfigService";
import { Select, MenuItem } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ErrorIcon from "@mui/icons-material/Error";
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
import ValidatePasswordContext from "../../../context/ValidatePasswordContext";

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
    width: 33%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;
  `
);

function ProfileManagement({ fetchData, setMessage, setFlag }) {
  let apiResponse;
  let methodName;
  let parameterset = [];
  const [loading, setLoading] = useState(false);
  const [newProfile, setNewProfile] = useState(false);
  const [profileDetails, setProfileDetails] = useState([]);
  const [deleteProfile, setDeleteProfile] = useState(false);
  const [showPassword, setshowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [selectedProfiles, setSelectedProfiles] = useState([]);
  const [profileName, setProfileName] = useState([]);
  const [anchorElMenu, setAnchorElMenu] = useState();
  const [addUser, setaddUser] = useState(false);
  const [deleteLoader, setDeleteLoader] = useState(false);
  const[logoutFlag,setLogoutFlag]=useState(true);
  const [showFlag, setShowFlag] = useState(false);
  const [selectedProfileName, setSelectedProfileName] = useState({
    name: "",
    desc: "",
  });
  const [twoProfiles, setTwoProfiles] = useState([]);
  const [remProfiles, setRemProfiles] = useState([]);
  const [profileUser, setProfileUser] = useState({
    isAdd: false,
    isDelete: false,
  });
  let count = 0;
  const [manualtrigger, setManualTrigger] = useState(count);
  let MenuRef = useRef(null);
  const {validatePassword}=useContext(ValidatePasswordContext);

  const FetchProfileDetails = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getProfileDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res && res.status !== "fail") {
      setProfileDetails(res.data.profileDetails);
      setLoading(false);
    }
  };
  const handleCheckboxChange = (id, event, name, desc) => {
    let data;
    data = { name: name, desc: desc };
    setSelectedProfiles((prevSelectedRows) => {
      if (prevSelectedRows.includes(id)) {
        return prevSelectedRows.filter((rowId) => rowId !== id);
      } else {
        return [...prevSelectedRows, id];
      }
    });
    setProfileName((prevData) => {
      const exists = prevData.some(
        (profile) => profile.name === name && profile.desc === desc
      );

      if (exists) {
        return prevData.filter(
          (profile) => !(profile.name === name && profile.desc === desc)
        );
      } else {
        return [...prevData, data];
      }
    });
  };
  const handleSelectAllClick = (event) => {
    if (selectedProfiles.length === profileDetails?.length) {
      setSelectedProfiles([]);
      setProfileName([]);
    } else {
      setSelectedProfiles(profileDetails.map((row) => row["Profile ID"]));
      profileDetails.forEach((row, index) => {
        const data = {
          name: row["Profile Name"],
          desc: row["Profile Description"],
        };
        setProfileName((prev) => [...prev, data]);
      });
    }
  };
  const DeleteProfile = async () => {
    const auth = await getSession("getSession");
    if (profileName.length > 0) {
      const parametersets = [];
      for (let i = 0; i < profileName.length; i++) {
        const parameterset = {
          parameter: [{ key: "profilename", value: profileName[i] }],
        };
        parametersets.push(parameterset);
      }
      const request = {
        request: {
          method: "deleteProfile",
          parameters: {
            parameterset: parametersets,
          },
        },
      };
      const result = await userActions(request, auth);
      try {
        if (result) {
          const profileData = result?.data?.response?.results?.result;
          if (Array.isArray(profileData)) {
            profileData.forEach((item) => {
              if (item.status === "success") {
                setDeleteProfile(false);
                setMessage([{"status":"success","message":"Profile Deleted Successfully"}]);
                setDeleteLoader(false);
                setFlag(true);
                FetchProfileDetails();
                setProfileName("");
              } else if (item.status === "fail") {
                setDeleteProfile(false);
                setMessage([{"status":"fail","message":item.reason}]);
              }
            });
          }
          // handleNotificationOpen({
          //   vertical: "top",
          //   horizontal: "right",
          //   open: true,
          // })();
        }
      } catch (e) {
        console.log(e, "error");
      }
    }
  };
  const PasswordValidate = async () => {
    setDeleteLoader(true);
if (password?.length > 0) {
      const result=await validatePassword(password);
        if(result){
          DeleteProfile();
        }
        setDeleteLoader(false);
      }
    };

  const handleMenuClick = () => {
    setAnchorElMenu(MenuRef.current);
  };
  const SetProfiles = () => {
    setTwoProfiles(profileName.slice(0, 2));
    setRemProfiles(profileName.slice(2, profileName.length));
    count = count++;
    setShowFlag(true);
  };
  useEffect(() => {
    FetchProfileDetails();
  }, []);

  useEffect(() => {
    if (manualtrigger) {
      setAnchorElMenu(MenuRef.current);
    }
  }, [manualtrigger]);

  useEffect(() => {
    if (profileName?.length > 0) SetProfiles();
  }, [profileName]);

  const openMenu = Boolean(anchorElMenu);
  const menuId = openMenu ? "basic-menu" : undefined;
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div className="container">
        <div className="new-user">
          <div style={{ color: "#6F6F6F" }}>
            <div style={{ fontWeight: 700, fontSize: "24px" }}>
              Profile Management
            </div>
            <div style={{ fontSize: "14px", paddingTop: "3px" }}>
              Manage user profiles
            </div>
          </div>

          <div onClick={() => setNewProfile(true)}>
            <div className="new-user-div">
              <i
                class="fa fa-plus-square"
                style={{ color: "#54A1DB", fontSize: "15px" }}
              ></i>
              <Tooltip title="add profile">
                <span className="newuser_icon">
                  <b>New Profile</b>
                </span>
              </Tooltip>
            </div>
          </div>
        </div>
        <div className="menu-search-container">
          <span>
            <Button
              style={{
                cursor:
                  selectedProfiles?.length > 0 ? "pointer" : "not-allowed",
                textTransform: "none",
              }}
              // id={menuId}
              ref={MenuRef}
              onClick={handleMenuClick}
              // aria-controls={openMenu ? "basic-menu" : undefined}
              // aria-haspopup="true"
              // aria-expanded={openMenu ? "true" : undefined}
            >
              <div
                style={{
                  display: "flex",
                  columnGap: "5px",
                  alignItems: "center",
                }}
              >
                <span style={{ fontSize: "15px" }}>Actions</span>
                <span>
                  <i className="fa fa-caret-down"></i>
                </span>
              </div>
            </Button>
            {selectedProfiles.length > 0 && (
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
                <MenuItem
                  className="menu-item-users"
                  onClick={() => setDeleteProfile(true)}
                >
                  {" "}
                  <i
                    className="fa fa-trash"
                    id="icon-table"
                    style={{ color: "red", fontSize: "14px" }}
                  ></i>
                  <span>
                    <b>Delete Profile</b>
                  </span>
                </MenuItem>
                <MenuItem
                  className="menu-item-users"
                  onClick={() => {
                    setProfileUser({
                      isAdd: true,
                      isDelete: false,
                    }),
                      setaddUser(true);
                  }}
                >
                  {" "}
                  <PersonAddIcon
                    style={{
                      color: "#838383",
                      fontSize: "21px",
                      cursor: "pointer",
                    }}
                  />
                  <span>
                    <b>Add User</b>
                  </span>
                </MenuItem>
                <MenuItem
                  className="menu-item-users"
                  onClick={() => {
                    setProfileUser({
                      isAdd: false,
                      isDelete: true,
                    }),
                      setaddUser(true);
                  }}
                >
                  <PersonRemoveIcon
                    style={{
                      color: "#838383",
                      fontSize: "21px",
                      cursor: "pointer",
                    }}
                  />
                  <span>
                    <b>Delete User</b>
                  </span>
                </MenuItem>
              </Menu>
            )}
          </span>
          <span className="search-field">
            <div className="search-bar">
              <SearchIcon style={{ color: "#757575" }} />
              <input type="text" placeholder="Search" />
            </div>
          </span>
        </div>
        {loading ? (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress />
          </div>
        ) : (
          <>
            {profileDetails?.length > 0 && profileDetails !== undefined && (
              <TableContainer className="table-container" component={Paper}>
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
                            checked={selectedProfiles.includes(
                              row["Profile ID"]
                            )}
                            onChange={(event) => {
                              setManualTrigger((count) => count + 1),
                                handleCheckboxChange(
                                  row["Profile ID"],
                                  event,
                                  row["Profile Name"],
                                  row["Profile Description"]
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
                                onClick={() => {
                                  setDeleteProfile(true),
                                    setProfileName([row["Profile Name"]]);
                                }}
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
                                onClick={() => {
                                  setProfileUser({
                                    isAdd: true,
                                    isDelete: false,
                                  }),
                                    setaddUser(true);
                                  setSelectedProfileName({
                                    name: row["Profile Name"],
                                    desc: row["Profile Description"],
                                  });
                                }}
                              />
                            </Tooltip>
                            <Tooltip title="remove user">
                              <PersonRemoveIcon
                                style={{
                                  color: "#838383",
                                  fontSize: "21px",
                                  cursor: "pointer",
                                }}
                                onClick={() => {
                                  setProfileUser({
                                    isAdd: false,
                                    isDelete: true,
                                  }),
                                    setaddUser(true);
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
          </>
        )}
      
        <Modal
          open={deleteProfile}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => {
            setDeleteProfile(false);
          }}
        >
          <ModalContent>
            <div className="title-dlt-common">
              <b>Delete Profile</b>
            </div>
            <div className="delete-main">
              <div style={{ fontSize: "16px" }}>
                <b>Are you sure?</b>
              </div>
              <div style={{ paddingTop: "9px" }}>
                {profileName?.length == 1
                  ? "You are about to delete this profile,this action cannot be undone:"
                  : "You are about to delete these profiles,this action cannot be undone:"}
              </div>

              <div className="delete">
                {profileName.length > 0 &&
                  profileName.map((name) => (
                    <div className="delete-icon" key={name}>
                      <ErrorIcon
                        style={{
                          color: "red",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      />
                      <span>{name}</span>
                    </div>
                  ))}
              </div>
              <div style={{ paddingTop: "12px" }}>
                <div style={{ paddingBottom: "10px" }}>
                  {profileName?.length === 1
                    ? "Please enter your password to delete the selected profile"
                    : "Please enter your password to delete the selected profiles"}
                </div>
                <form style={{ width: "62%" }}>
                  <div style={{ paddingBottom: "3px" }}>
                    <label><b>Enter Your Password(*)</b></label>
                  </div>

                  <div className="password-div-userdelete">
                    <input
                      className="input-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="enter your password"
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
                    borderRadius: "4px",
                    padding: "3px",
                  }}
                  onClick={() => setDeleteProfile(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                  PasswordValidate()
                  }}
                  style={{
                    backgroundColor: "#DB2828",
                    color: "white",
                    textTransform: "none",
                    borderRadius: "4px",
                    padding: "3px",
                  }}
                >
                  {deleteLoader ? (
                    <div className="loader-button">
                      <CircularProgress />
                    </div>
                  ) : (
                    <span>Delete</span>
                  )}
                </Button>
              </div>
            </div>
          </ModalContent>
        </Modal>
{console.log(newProfile,"new profile")}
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
        {console.log(selectedProfileName, "selectedprofilename")}
        {addUser && (
          <AddUser
            addUser={addUser}
            setaddUser={setaddUser}
            fetchData={fetchData}
            FetchProfileDetails={FetchProfileDetails}
            profileDetails={profileDetails}
            setFlag={setFlag}
            setMessage={setMessage}
            profileUser={profileUser}
            selectedProfileName={selectedProfileName}
            profileName={profileName}
            twoProfiles={twoProfiles}
            remProfiles={remProfiles}
            setShowFlag={setShowFlag}
            showFlag={showFlag}
          />
        )}
      </div>
    </div>
  );
}
export default ProfileManagement;
