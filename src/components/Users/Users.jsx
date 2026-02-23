import React, { useState, useEffect, useRef, useContext } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Chip from "@mui/material/Chip";
import Button from "@mui/material/Button";
import "./Users.css";
import PropTypes from "prop-types";
import { userActions, getSession } from "../../Config/ConfigService";
import ErrorIcon from "@mui/icons-material/Error";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import LockResetIcon from "@mui/icons-material/LockReset";
import CommentBankRoundedIcon from "@mui/icons-material/CommentBankRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import Tooltip from "@mui/material/Tooltip";
import NewUser from "../Modal/NewUser";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import config from "../../Config/config.json";
import UserTypeContext from "../../context/UserTypeContext";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
} from "@mui/material";
import EditAdminInfo from "../EditAdminInfo/EditAdminInfo";
import AdminInformation from "../AdminInformation/AdminInformation";
import Popover from "@mui/material/Popover";
import Typography from "@mui/material/Typography";
import UpdatePassword from "../Password/UpdatePassword";
import ApiKey from "../ApiKey/ApiKey";
import { Password } from "@mui/icons-material";
import axios from "axios";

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
  // border:2px solid white`;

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
    border-radius: 5px;
  border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
    box-shadow: 0 4px 12px
      ${theme.palette.mode === "dark" ? "rgb(0 0 0 / 0.5)" : "rgb(0 0 0 / 0.2)"};
    padding: 182px 221px;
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
function Users({
  rows,
  columns,
  stArray,
  FetchUsers,
  selectedItem,
  setTrigger,
  flag,
  setFlag,
  message,
  setMessage,
  handleNotificationOpen,
  fetchData,
}) {
  const [selectedRows, setSelectedRows] = useState([]);
  
  const { userType } = useContext(UserTypeContext);
  const [rowId, setRowId] = useState();
  const [checked, setChecked] = useState();
  const [isopen, setIsOpen] = useState(false);
  const [maxSubscriptions, setMaxSubscriptions] = useState("");
  const [endDate, setEndDate] = useState("");
  const [organization, setOrganization] = useState("");
  const [openModal, setModalOpen] = useState(false);
  const [apivalue, setApiValue] = useState(false);
  const [apiKeyEnabled, setApiKeyEnabled] = useState(false);
  const[dateColor,setDateColor]=useState('inherit');
  let MenuRef = useRef(null);
  const [editAdmin, setEditAdmin] = useState(false);
  const [Name, setName] = useState("");
  const [Role, setRole] = useState("");
  const [emailId, setEmailId] = useState("");
  const [anchorEl, setAnchorEl] = useState(null);
  const [updatePassword, setUpdatePassword] = useState(false);
  const [isupdate, setIsUpdate] = useState(false);
  const [Id, setId] = useState([]);
  const [apiKey, setApiKey] = useState(false);
  const [anchorElMenu, setAnchorElMenu] = useState();
  const [subscriptionStatus, setSubscriptionStatus] = useState(false);
  const [value, setValue] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setshowPassword] = useState("");
  let prev = 0;
  const [manualtrigger, setManualTrigger] = useState(prev);
  // const {adminUsers,setAdminUsers,applicationUsers,setApplicationUsers} = useContext(UserContext);

  const handleClickPopover = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClosePopover = () => {
    setAnchorEl(null);
  };

  const handleMenuClick = (event) => {
    setAnchorElMenu(MenuRef.current);
  };
  const handleMenuClose = () => {
    setAnchorElMenu(null);
  };

  const handleEditAdmin = (
    name,
    email,
    role,
    org,
    max_subscriptions,
    expiry_date
  ) => {
    setName(name);
    setEmailId(email);
    setRole(role);
    setOrganization(org);
    setEndDate(expiry_date);
    setMaxSubscriptions(max_subscriptions);
    setEditAdmin(true);
    console.log("called");
  };

  const handleCheckboxChange = (id, event, loginid) => {
    setSelectedRows((prevSelectedRows) => {
      if (prevSelectedRows.includes(id)) {
        return prevSelectedRows.filter((rowId) => rowId !== id);
      } else {
        return [...prevSelectedRows, id];
      }
    });
    setId((prevId) => {
      if (prevId.includes(loginid)) {
        return prevId?.filter((userId) => userId !== loginid);
      } else {
        return [...prevId, loginid];
      }
    });
  };

  const handleSelectAllClick = (event) => {
    if (selectedRows.length === rows.length) {
      setSelectedRows([]);
      setId([]);
    } else {
      setSelectedRows(rows.map((row) => row.UID));
      setId(rows.map((row) => row.login_id));
    }
  };

  const DeleteUser = async () => {
    const auth = await getSession("getSession");
    if (Id?.length > 0) {
      const parametersets = [];
      for (let i = 0; i < Id.length; i++) {
        const parameterset = {
          parameter: [{ key: "id", value: Id[i] }],
        };

        parametersets.push(parameterset);
      }
      const request = {
        request: {
          method: "removeUser",
          parameters: {
            parameterset: parametersets,
          },
        },
      };
      const result = await userActions(request, auth);
      try {
        if (result) {
          const deleteData = result?.data?.response?.results?.result;
          if (Array.isArray(deleteData)) {
            deleteData.forEach((item) => {
              if (item.status === "success") {
                setIsOpen(false);
                setMessage("User Deleted Successfully");
                setFlag(true);
                FetchUsers();
                setId("");
              } else if (item.status === "fail") {
                setIsOpen(false);
                setMessage(item.reason);
              }
            });
          }
          handleNotificationOpen({
            vertical: "top",
            horizontal: "right",
            open: true,
          })();
        }
      } catch (e) {
        console.log(e, "error");
      }
    }
  };

 

  function TableCellDate({ row, adminId }) { 
    const today = new Date();
    const endDate = new Date(row.end_date);
    const daysDiff = Math.floor((endDate - today) / (1000 * 60 * 60 * 24));

    let color = 'inherit'; 
    let title;
  console.log(daysDiff,"daysdiff")
    if (row.admin_id === adminId) {
      if (daysDiff < 0) {
        color = 'red';
        title="expired";
      } else if (daysDiff <= 60) { 
        color = '#FFC94A';
        title="expiring in "+daysDiff+" days";
      } else {
        color = 'black';
        title="expiring in "+daysDiff+" days";
      }
    }
  console.log(title,"title")
    return (
      <Tooltip title={title}>
      <TableCell className="table-cell-date" key={row.admin_id} style={{ color:color }}>
    <b>{row.end_date}</b>
      </TableCell>
      </Tooltip>
    );
  }


//   function TableCellName({ row, adminId }) {
//     const today = new Date();
//     const endDate = new Date(row.end_date);
//     const daysDiff = Math.floor((endDate - today) / (1000 * 60 * 60 * 24));
//   console.log(daysDiff,"diff")
//     let color = 'inherit'; 
//   let border="inherit";
//   let backgroundColor='inherit';
//     if (row.admin_id === adminId) {
//       if (daysDiff < 0) {
//         color = 'black';
//         border="1px solid red";
//         backgroundColor="red";
//       } else if (daysDiff <= 60) { 
//         color = 'black';
//         border="1px solid #FFC94A";
//         backgroundColor="#FFC94A";
//       } else {
//         color = 'black';
//         border="1px solid #21BA45";
//         backgroundColor="#21BA45";
//       }
//     }
  
//     return (
//       <TableCell className="table-cell-name" key={row.admin_id} >
//         <b>
//    <Chip
// className="chip-profile"
// label={row.name}
// style={{ color:color,backgroundColor:backgroundColor,border:border }}
// variant="outlined"
// /></b></TableCell>
//     )
//   }
  

  const handleChange = async (event) => {
    let val;
    if (apivalue) {
      setApiValue(false);

      val = "disable";
    } else {
      setApiValue(true);
      val = "enable";
    }
    UpdateApiKeyStatus(val, event);
  };

  const UpdateApiKeyStatus = async (val, event) => {
    let request;
    const auth = await getSession("getSession");
    console.log(rowId !== undefined, val);
    if (rowId?.length > 0 && rowId !== undefined && val) {
      request = {
        request: {
          method: "updateApiKeyStatus",
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: rowId,
                  },
                  {
                    key: "option",
                    value: val,
                  },
                ],
              },
            ],
          },
        },
      };
      const result = await userActions(request, auth);
      if (result) {
        const updateKey = result?.data?.response?.results?.result;
        if (Array.isArray(updateKey)) {
          updateKey.forEach((item) => {
            if (item.status === "success") {
              setChecked(!checked);
              setMessage(item.reason);
              setApiKeyEnabled(true);
              setFlag(true);
              // FetchUsers();
            } else if (item.status === "fail") {
              setMessage(item.reason);
              setApiKeyEnabled(false);
            }
          });
        }
      }
      handleNotificationOpen({
        vertical: "top",
        horizontal: "right",
        open: true,
      })();
    }
  };

  const handleModalOpen = () => {
    setModalOpen(true);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  const openPopover = Boolean(anchorEl);
  const id = openPopover ? "simple-popover" : undefined;
  const openMenu = Boolean(anchorElMenu);
  const menuId = openMenu ? "basic-menu" : undefined;

  // useEffect(() => {
  //   if (value === "enabled") {
  //     setChecked(true);
  //     setApiValue(true);
  //   } else if (value === "disabled" || value === "unknown") {
  //     setChecked(false);
  //     setApiValue(false);
  //   }
  // }, [value]);
  useEffect(() => {
    if (manualtrigger) {
      setAnchorElMenu(MenuRef.current);
    }
  }, [manualtrigger]);
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <div className="new-user" title="add user">
        <div style={{ color: "#6F6F6F" }}>
          <div style={{ fontWeight: 700, fontSize: "24px" }}>Users</div>
          <div style={{ fontSize: "14px" }}>
            Manage your users and their preferences
          </div>
        </div>

        <div onClick={handleModalOpen}>
          <div
            style={{ display: "flex", columnGap: "5px", alignItems: "center" }}
          >
            <i
              class="fa fa-plus-square"
              style={{ color: "#54A1DB", fontSize: "15px" }}
            ></i>

            <span className="newuser_icon">
              <b>
                {selectedItem === "adminusers"
                  ? "New Admin User"
                  : selectedItem === "applicationusers"
                  ? "New Application User"
                  : selectedItem === "ancorusers"
                  ? "New InHouse User"
                  : selectedItem === "otherusers"
                  ? "New User"
                  : ""}
              </b>
            </span>
          </div>
        </div>
      </div>
      <div className="menu-search-container">
        {selectedRows?.length > 0 && (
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
              onClose={handleMenuClose}
              MenuListProps={{
                "aria-labelledby": "basic-button",
              }}
              className="menu-actions"
            >
              <MenuItem onClick={handleOpen} className="menu-item-users">
                {" "}
                <i
                  title="delete"
                  className="fa fa-trash"
                  style={{ color: "red" }}
                ></i>
              </MenuItem>
              <MenuItem
                onClick={() => setUpdatePassword(true)}
                className="menu-item-users"
              >
                {" "}
                <i
                  class="fa fa-key"
                  title="update password"
                  style={{ color: "#838383", cursor: "pointer" }}
                ></i>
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

      {rows?.length > 0 && columns?.length > 0 && (
        <TableContainer className="table-container" component={Paper}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow style={{ background: "#F9F9F9" }}>
                <TableCell className="checkbox">
                  <Checkbox
                    indeterminate={
                      selectedRows.length > 0 &&
                      selectedRows.length < rows.length
                    }
                    checked={selectedRows.length === rows.length}
                    onChange={(event) => {
                      setManualTrigger((prev) => prev + 1),
                        handleSelectAllClick(event);
                    }}
                  />
                </TableCell>

                <TableCell className="table-cell">
                  <b>UID</b>
                </TableCell>
                <TableCell className="table-cell-name">
                  <b>Name</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>Admin ID</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>Email ID</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>Login ID</b>
                </TableCell>
                <TableCell className="table-cell-date">
                  <b>Start Date</b>
                </TableCell>
                <TableCell className="table-cell-date">
                  <b> End Date</b>
                </TableCell>
                <TableCell className="table-cell-name">
                  <b> Role</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b> Organization</b>
                </TableCell>
                {selectedItem === "adminusers" && (
                  <TableCell className="table-cell">
                    <b>Subscription</b>
                  </TableCell>
                )}
                {/* <TableCell className="table-cell">
                  <b>Subscription Limit</b>
                </TableCell> */}

                {(selectedItem === "adminusers" ||
                  selectedItem === "applicationusers" ||
                  selectedItem === "accountmanagement") && (
                  <TableCell className="table-cell-info">
                    <b>Accounts</b>
                  </TableCell>
                )}
                <TableCell className="table-cell">
                  <b>Action</b>
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row, rowIndex) => (
                <TableRow
                  key={row.UID}
                  style={
                    rowIndex % 2
                      ? { background: "#F9F9F9" }
                      : { background: "white" }
                  }
                >
                  <TableCell className="checkbox">
                    <Checkbox
                      checked={selectedRows.includes(row.UID)}
                      onChange={(event) => {
                        setManualTrigger((prev) => prev + 1),
                          handleCheckboxChange(row.UID, event, row.login_id);
                      }}
                    />
                  </TableCell>

                  <TableCell className="table-cell">{row.UID}</TableCell>
                  <TableCell className="table-cell-name"><b>{row.name}</b></TableCell>
                  <TableCell className="table-cell">{row.admin_id}</TableCell>
                  <TableCell className="table-cell">{row.email}</TableCell>
                  <TableCell className="table-cell">{row.login_id}</TableCell>
                  <TableCell className="table-cell-date">
                   <b style={{color:"#21BA45"}}> {row.start_date}</b>
                  </TableCell>
                  <TableCellDate key={row.admin_id} row={row} adminId={row.admin_id} />
                  <TableCell className="table-cell-name">
                    {row.role === "ADMIN"
                      ? config.ADMIN
                      : row.role === "APPLICATION_USER"
                      ? config.APPLICATION_USER
                      : row.role === "SUPERUSER"
                      ? config.SUPERUSER
                      : row.role === "ANCOR"
                      ? config.ANCOR
                      : ""}
                  </TableCell>
                  <TableCell className="table-cell">
                    {row.organization}
                  </TableCell>
                  {selectedItem === "adminusers" && (
                    <TableCell className="table-cell">
                      {row.subscriptioncount}/{row.subscriptionlimit}
                    </TableCell>
                  )}
                  {/* <TableCell className="table-cell">{row.subscriptionlimit}</TableCell> */}
                  {(row.role === "ADMIN" ||
                    row.role === "APPLICATION_USER" ||
                    selectedItem === "accountmanagement") && (
                    <TableCell
                      className="table-cell-info"
                      style={{
                        borderRight: "1px solid lightgrey",
                        color: "#2185D0",
                      }}
                      onClick={(event) => handleClickPopover(event)}
                    >
                      <i
                        class="fa fa-info-circle"
                        style={{
                          color:
                            row.role === "ADMIN" ||
                            row.role === "APPLICATION_USER"
                              ? "#2185D0"
                              : "#838383",
                          cursor:
                            row.role === "ADMIN" ||
                            row.role === "APPLICATION_USER"
                              ? "pointer"
                              : "not-allowed",
                        }}
                      ></i>
                    </TableCell>
                  )}
                  <TableCell key={rowIndex} className="table-cell-action">
                    <div className="table-icons">
                      <span
                        style={{
                          borderRadius: "2px",
                          backgroundColor: "#21BA45",
                          color: "white",
                          fontSize: "9px",
                          padding: "2px",
                          cursor: "pointer",
                        }}
                        onClick={() => {
                          setApiKey(true),
                            setRowId(row.login_id),
                            // setValue(val),
                            setRole(row.role);
                        }}
                      >
                        API Key
                      </span>
                      {(row.role === "ADMIN" || row.role === "ANCOR") && (
                        <Tooltip title="edit">
                          <i
                            className="fa fa-pencil-square-o"
                            id="icon-table"
                            onClick={() => {
                              handleEditAdmin(
                                row.name,
                                row.login_id,
                                row.role,
                                row.organization,
                                row.subscription_limit,
                                row.end_date
                              );

                              setRowId(row.login_id);
                              // setValue(val);
                            }}
                            style={{ color: "#2185D0" }}
                          ></i>
                        </Tooltip>
                      )}
                      <Tooltip title="delete">
                        <i
                          className="fa fa-trash"
                          id="icon-table"
                          style={{ color: "red" }}
                          onClick={() => {
                            setRowId(row.UID);
                            setId([row.login_id]);
                            handleOpen();
                          }}
                        ></i>
                      </Tooltip>
                      <Tooltip title="update password">
                        <LockResetIcon
                          style={{
                            color: "#838383",
                            fontSize: "21px",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setId(row.login_id);
                            setUpdatePassword(true);
                          }}
                        />
                      </Tooltip>
                      <Tooltip title="Authentication">
                        <VerifiedUserRoundedIcon
                          style={{
                            color: "rgb(131,131,131)",
                            fontSize: "16px",
                            cursor: "pointer",
                          }}
                        />
                      </Tooltip>
                      {userType === "cloud" && (
                        <Tooltip title="Whitelabel Status">
                          <CommentBankRoundedIcon
                            style={{
                              color: "rgb(131,131,131)",
                              fontSize: "16px",
                              cursor:
                                row.role === "ANCOR"
                                  ? "pointer"
                                  : "not-allowed",
                            }}
                          />
                        </Tooltip>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      {openModal && (
        <NewUser
          isOpen={openModal}
          setModalOpen={setModalOpen}
          setMessage={setMessage}
          FetchUsers={FetchUsers}
          setFlag={setFlag}
          handleNotificationOpen={handleNotificationOpen}
          selectedItem={selectedItem}
        />
      )}

      {editAdmin && Name && emailId && Role && endDate && (
        <EditAdminInfo
          isOpen={editAdmin}
          setEditAdmin={setEditAdmin}
          Name={Name}
          email={emailId}
          Role={Role}
          FetchUsers={FetchUsers}
          setMessage={setMessage}
          checked={checked}
          setChecked={setChecked}
          handleChange={handleChange}
          setFlag={setFlag}
          handleNotificationOpen={handleNotificationOpen}
          maxSubscriptions={maxSubscriptions}
          setMaxSubscriptions={setMaxSubscriptions}
          endDate={endDate}
          setEndDate={setEndDate}
          organization={organization}
          setOrganization={setOrganization}
          selectedItem={selectedItem}
          fetchData={fetchData}
        />
      )}
      {updatePassword && (
        <UpdatePassword
          isOpen={updatePassword}
          setUpdatePassword={setUpdatePassword}
          message={message}
          setMessage={setMessage}
          setIsUpdate={setIsUpdate}
          isupdate={isupdate}
          selectedRows={selectedRows}
          Id={Id}
          setFlag={setFlag}
          handleNotificationOpen={handleNotificationOpen}
          setId={setId}
        />
      )}
      {apiKey && (
        <ApiKey
          isOpen={apiKey}
          setApiKey={setApiKey}
          rowId={rowId}
          value={value}
          setValue={setValue}
          FetchUsers={FetchUsers}
          setMessage={setMessage}
          subscriptionStatus={subscriptionStatus}
          setSubscriptionStatus={setSubscriptionStatus}
          apivalue={apivalue}
          setApiValue={setApiValue}
          UpdateApiKeyStatus={UpdateApiKeyStatus}
          Ischecked={checked}
          setChecked={setChecked}
          apiKeyEnabled={apiKeyEnabled}
          handleChange={handleChange}
          role={Role}
          SetFlag={setFlag}
          handleNotificationOpen={handleNotificationOpen}
        />
      )}

      {isopen && (
        <Modal className="modal-delete-user"
          open={isopen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => {
            setIsOpen(false);
          }}
        >
          <ModalContent>
            <div className="user-delete">
              <b>Delete User</b>
            </div>
            <div className="delete-main">
              <div style={{ fontSize: "16px" }}>
                <b>Are you sure?</b>
              </div>
              <div style={{ paddingTop: "9px" }}>
                {Id?.length == 1
                  ? "You are about to delete this user,this action cannot be undone:"
                  : "You are about to delete these users,this action cannot be undone:"}
              </div>

              <div className="delete">
                {Id.length > 0 &&
                  Id.map((user) => (
                    <div className="delete-icon" key={user}>
                      <ErrorIcon
                        style={{
                          color: "red",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      />
                      <span>{user}</span>
                    </div>
                  ))}
              </div>
              <div style={{ position: "absolute", top: "160px" }}>
                <div style={{ paddingBottom: "10px" }}>
                  {Id?.length === 1
                    ? "Please enter your password to delete the selected users"
                    : "Please enter your password to delete the selected users"}
                </div>
                <form style={{ width: "100%" }}>
                  <label>Enter Your Password(*)</label>
                  <br />
                  <div
                 className="password-div-userdelete"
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
                    borderRadius: "4px",
                    color: "black",
                    textTransform: "none",
                    padding: "3px",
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
                    padding: "3px",
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}

export default Users;
