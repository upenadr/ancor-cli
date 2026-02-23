import React, { useState, useEffect, useRef, useContext } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import { Link } from "react-router-dom";
import Services from "../Services/Services";
import "./Users.css";
import { userActions, getSession } from "../../../../Config/ConfigService";
import SearchIcon from "@mui/icons-material/Search";
import ManageAccountsIcon from "@mui/icons-material/ManageAccounts";
import CommentBankRoundedIcon from "@mui/icons-material/CommentBankRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import Tooltip from "@mui/material/Tooltip";
import NewUser from "../NewUser/NewUser";
import config from "../../../../Config/config.json";
import UserTypeContext from "../../../../context/UserTypeContext";
import MiscellaneousServicesIcon from "@mui/icons-material/MiscellaneousServices";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
  CircularProgress
} from "@mui/material";
import EditAdminInfo from "../EditAdminInfo/EditAdminInfo";
import UpdatePassword from "../Password/UpdatePassword";
import ApiKey from "../ApiKey/ApiKey";
import DeleteUser from "../DeleteUser/DeleteUser";

function Users({
  token,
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
  const [services, setServices] = useState(false);
  const { userType, setAdminId, adminId } = useContext(UserTypeContext);
  const [rowId, setRowId] = useState();
  const [checked, setChecked] = useState();
  const [isDelete, setIsDelete] = useState(false);
  const [maxSubscriptions, setMaxSubscriptions] = useState("");
  const [endDate, setEndDate] = useState("");
  const [organization, setOrganization] = useState("");
  const [newUser, setNewUser] = useState(false);
  const [apivalue, setApiValue] = useState(false);
  const [apiKeyEnabled, setApiKeyEnabled] = useState(false);
  const [dateColor, setDateColor] = useState("inherit");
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
  let prev = 0;
  const [manualtrigger, setManualTrigger] = useState(prev);
  let methodName;
  let apiResponse;
  let parameterset = [];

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

  function TableCellDate({ row, adminId }) {
    const today = new Date();
    const endDate = new Date(row.end_date);
    const daysDiff = Math.floor((endDate - today) / (1000 * 60 * 60 * 24));

    let color = "inherit";
    let title;
    if (row.admin_id === adminId) {
      if (daysDiff < 0) {
        color = "red";
        title = "expired";
      } else if (daysDiff <= 60) {
        color = "#FFC94A";
        title = "expiring in " + daysDiff + " days";
      } else {
        color = "black";
        title = "expiring in " + daysDiff + " days";
      }
    }
    return (
      <Tooltip title={title}>
        <TableCell
          className="table-cell-date"
          key={row.admin_id}
          style={{ color: color }}
        >
          <b>{row.end_date}</b>
        </TableCell>
      </Tooltip>
    );
  }
  const handleChange = async (event) => {
    let val;
    if (apivalue) {
      setApiValue(false);

      val = "disable";
    } else {
      setApiValue(true);
      val = "enable";
    }
    console.log("triggered by handlechange")
   const res= UpdateApiKeyStatus(val, event);
   return res;
  };

  const UpdateApiKeyStatus = async (val, event) => {
    apiResponse = true;
    let messages=[];
    if (rowId?.length > 0 && rowId !== undefined && val) {
      methodName = "updateAPIKeyStatus"
        parameterset = [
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
        ];
    }
    const result = await fetchData(methodName, parameterset, apiResponse);
    if (result) {
      const updateKey = result?.data?.response?.results?.result;
      if (Array.isArray(updateKey)) {
        updateKey.forEach((item) => {
          if (item.status === "success") {
          
            setChecked(!checked);
            messages.push({"status":"success","message":item.reason});
            // setApiKeyEnabled(true);
           
          } else if (item.status === "fail") {
            messages.push({"status":"fail","message":item.reason});
            // setApiKeyEnabled(false);
          }
        });
      }
    }
    return messages;
  };

  const handleModalOpen = () => {
    setNewUser(true);
  };

  const handleOpen = () => {
    setIsDelete(true);
  };

  const openPopover = Boolean(anchorEl);
  const id = openPopover ? "simple-popover" : undefined;
  const openMenu = Boolean(anchorElMenu);
  const menuId = openMenu ? "basic-menu" : undefined;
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
      <div className="new-user">
        <div style={{ color: "#6F6F6F" }}>
          <div style={{ fontWeight: 700, fontSize: "24px" }}>
           {config[selectedItem]+" Users"}
          </div>
          <div style={{ fontSize: "14px", paddingTop: "3px" }}>
          {config.UserSubtitle}
          </div>
        </div>

        <div style={{cursor:"pointer"}} onClick={() => handleModalOpen()}>
          <div className="new-user-div">
            <i
              class="fa fa-plus-square"
              style={{ color: "#54A1DB", fontSize: "15px" }}
            ></i>
            <Tooltip title="add user">
              <span className="newuser_icon">
                <b>{config.addUser}</b>
              </span>
            </Tooltip>
          </div>
        </div>
      </div>

      <div className="menu-search-container">
        <span>
          <Button
            style={{
              cursor: selectedRows?.length > 0 ? "pointer" : "not-allowed",
              textTransform: "none",
            }}
            // id={menuId}
            ref={MenuRef}
            onClick={handleMenuClick}
            // aria-controls={openMenu ? "basic-menu" : undefined}
            // aria-haspopup="true"
            // aria-expanded={openMenu ? "true" : undefined}
          >
            <div>
              <span style={{ fontSize: "15px" }}>
                <b>{config.Actions}</b>
              </span>
              <span>
                <i className="fa fa-caret-down"></i>
              </span>
            </div>
          </Button>
          {selectedRows?.length > 0 && (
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
                <i
                  title="delete"
                  className="fa fa-trash"
                  style={{ color: "red",fontSize:"14px"}}
                ></i>
                <span>
                  <b>{config.deleteUser}</b>
                </span>
              </MenuItem>
              <MenuItem
                onClick={() => setUpdatePassword(true)}
                className="menu-item-users"
              >
                <i
                  class="fa fa-key"
                  title="update password"
                  style={{ color: "#838383",fontSize:"14px"}}
                ></i>
                <span>
                  <b>{config.updatePassword}</b>
                </span>
              </MenuItem>
            </Menu>
          )}
        </span>
        <span className="search-field">
          <div className="search-bar">
            <SearchIcon style={{ color: "#757575",fontSize:"19px" }} />
            <input type="text" placeholder="Search" />
          </div>
        </span>
      </div>
       {(rows && rows?.length > 0 && columns && columns?.length > 0) ? (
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
                  <b>{config.table[0]}</b>
                </TableCell>
                <TableCell className="table-cell-name">
                  <b>{config.table[1]}</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>{config.table[2]}</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>{config.table[3]}</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b>{config.table[4]}</b>
                </TableCell>
                <TableCell className="table-cell-date">
                  <b>{config.table[5]}</b>
                </TableCell>
                <TableCell className="table-cell-date">
                  <b> {config.table[6]}</b>
                </TableCell>
                <TableCell className="table-cell-name">
                  <b> {config.table[7]}</b>
                </TableCell>
                <TableCell className="table-cell">
                  <b> {config.table[8]}</b>
                </TableCell>
                {selectedItem === "adminusers" && (
                  <TableCell className="table-cell">
                    <b> {config.table[9]}</b>
                  </TableCell>
                )}
              
                {(selectedItem === "adminusers" ||
                  selectedItem === "applicationusers" ||
                  selectedItem === "accountmanagement") && (
                  <TableCell className="table-cell-info">
                    <b>{config.table[10]}</b>
                  </TableCell>
                )}
                <TableCell className="table-cell">
                  <b>{config.table[11]}</b>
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
                  <TableCell className="table-cell-name">
                    <b>{row.name}</b>
                  </TableCell>
                  <TableCell className="table-cell">{row.admin_id}</TableCell>
                  <TableCell className="table-cell">{row.email}</TableCell>
                  <TableCell className="table-cell">{row.login_id}</TableCell>
                  <TableCell className="table-cell-date">
                    <b> {row.start_date}</b>
                  </TableCell>
                  <TableCellDate
                    key={row.admin_id}
                    row={row}
                    adminId={row.admin_id}
                  />
                  <TableCell className="table-cell-name">
                    {config[row.role]}
                  </TableCell>
                  <TableCell className="table-cell">
                    {row.organization}
                  </TableCell>
                  {selectedItem === "adminusers" && (
                    <TableCell className="table-cell">
                      {row.subscriptioncount}/{row.subscriptionlimit}
                    </TableCell>
                  )}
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
                      <Link
                        to={`/services/usermanagement/accounts${
                          token ? `?con-badge=${token}` : ""
                        }`}
                        style={{
                          color: "white",
                          textDecoration: "none",
                        }}
                      >
                        <ManageAccountsIcon
                          style={{
                            fontSize: "21px",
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
                          onClick={() => setAdminId(row.login_id)}
                        />
                      </Link>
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
                            setRole(row.role);
                        }}
                      >
                        {config["API Key"]}
                      </span>
                      {(row.role === "ADMIN" || row.role === "ANCOR") && (
                        <Tooltip title="edit user">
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

                      <Tooltip title="delete user">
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
                      <Tooltip title="service provision">
                        <MiscellaneousServicesIcon
                          style={{
                            color: "#838383",
                            fontSize: "21px",
                            cursor: "pointer",
                          }}
                          onClick={() => {
                            setServices(true), setId(row.login_id);
                          }}
                        />
                      </Tooltip>
                      <Tooltip title="authentication">
                        <VerifiedUserRoundedIcon
                          style={{
                            color: "rgb(131,131,131)",
                            fontSize: "16px",
                            cursor: "pointer",
                          }}
                        />
                      </Tooltip>
                      {userType === "cloud" && (
                        <Tooltip title="whitelabel status">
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
      ):(
    <div style={{display:"flex",justifyContent:"center"}}>
<CircularProgress/>
          </div>
      )}
      {services && (
        <Services
          isOpen={services}
          setServices={setServices}
          fetchData={fetchData}
          Id={Id}
          setMessage={setMessage}
          setFlag={setFlag}
        />
      )}
      {console.log(newUser,"new user in return")}
      {newUser && (
        <NewUser
          newUser={newUser}
          setNewUser={setNewUser}
          setMessage={setMessage}
          FetchUsers={FetchUsers}
          handleNotificationOpen={handleNotificationOpen}
          selectedItem={selectedItem}
          fetchData={fetchData}
        />
      )}

      {editAdmin && Name && emailId && Role && endDate && (
        <EditAdminInfo
          editAdmin={editAdmin}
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
          apiKey={apiKey}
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
          handleChange={handleChange}
          role={Role}
          fetchData={fetchData}
        />
      )}
      {isDelete && (
        <DeleteUser isDelete={isDelete} setIsDelete={setIsDelete} Id={Id} setMessage={setMessage} setId={setId} FetchUsers={FetchUsers}
        fetchData={fetchData}
        />
      )}
    </div>
  );
}

export default Users;
