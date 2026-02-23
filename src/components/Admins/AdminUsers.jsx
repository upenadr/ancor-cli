import React, { useState, useEffect, useRef } from "react";

import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import PropTypes from "prop-types";
import { getUsers, userActions } from "../../Config/ConfigService";
import { styled, css } from "@mui/system";
import Grid from "@mui/material/Grid";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import NewUser from "../Modal/NewUser";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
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
import "./AdminUsers.css";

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
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    overflow: hidden;
    background-color: ${theme.palette.mode === "dark" ? grey[900] : "#fff"};
    border-radius: 8px;
    border: 1px solid ${theme.palette.mode === "dark" ? grey[700] : grey[200]};
    box-shadow: 0 4px 12px
      ${theme.palette.mode === "dark" ? "rgb(0 0 0 / 0.5)" : "rgb(0 0 0 / 0.2)"};
    padding: 50px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 245px;
    left: 484px;
    border-bottom: 1px solid black;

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

function AdminUsers({ setRows, rows, columns, stArray }) {
  let newRow = [];
  const [adminRow, setAdminRow] = useState(rows);

  const FetchAdmins = () => {
    if (rows?.length > 0) {
      rows.forEach((row) => {
        if (row.Role === "ADMIN") {
          newRow.push(row);
        }
      });
      setAdminRow(newRow);
    }
  };
  
  

  useEffect(() => {
    FetchAdmins();
  }, []);

  return (
    <div className="container">
    <div className="new-user" title="add user" onClick={handleModalOpen}>
      <span style={{ color: "#6F6F6F" }}>
        <div style={{ fontWeight: 700, fontSize: "24px" }}>Users</div>
        <div>Modify your users and their preferences</div>
      </span>

      <span>
        <div style={{ display: "flex", columnGap: "5px" }}>
          <i
            class="fa fa-plus-square"
            style={{ color: "#54A1DB", fontSize: "15px" }}
          ></i>

          <span className="newuser_icon">
            <b>New User</b>
          </span>
        </div>
      </span>
    </div>
    {/* <div className="before-menu">
      <span>
        {" "}
        <div className="menu-container" ref={MenuRef}>
          {selectedRows?.length > 0 && (
            <>
              <Button
                id={menuId}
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
              >
                <MenuItem onClick={handleMenuClose}>
                  {" "}
                  <i
                    title="delete"
                    className="fa fa-trash"
                    style={{ color: "red" }}
                    onClick={() => {
                      handleOpen();
                    }}
                  ></i>
                </MenuItem>
                <MenuItem onClick={handleMenuClose}>
                  {" "}
                  <i
                    class="fa fa-key"
                    title="update password"
                    style={{ color: "#838383", cursor: "pointer" }}
                    onClick={() => {
                      setUpdatePassword(true);
                    }}
                  ></i>
                </MenuItem>
              </Menu>
            </>
          )}
        </div>
      </span>
      <span>
        {" "}
        <div className="search-field">
          <span style={{ padding: "5px" }}>Search:</span>
          <span>
            <input type="text"></input>
          </span>
        </div>
      </span>
    </div> */}

        {stArray?.length > 0 && (
          <TableContainer className="table-container" component={Paper}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow style={{ background: "#F9F9F9" }}>
                  <TableCell className="table-cell">
                    <Checkbox
                      indeterminate={
                        selectedRows.length > 0 &&
                        selectedRows.length < adminRow.length
                      }
                      checked={selectedRows.length === adminRow.length}
                      onChange={(event) => handleSelectAllClick(event)}
                    />
                  </TableCell>
                  {columns?.map((column) => (
                    <TableCell className="table-cell">
                      <b>{column}</b>
                    </TableCell>
                  ))}
                  <TableCell className="table-cell">
                    <b>Maximum Subscriptions</b>
                  </TableCell>
                  <TableCell className="table-cell">
                    <b>In Use Subscriptions</b>
                  </TableCell>
                  <TableCell className="table-cell">
                    <b>Organization</b>
                  </TableCell>
                  <TableCell className="table-cell">
                    <b>Accounts</b>
                  </TableCell>
                  <TableCell className="table-cell">
                    <b>Action</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {adminRow?.map((row, rowIndex) => (
                  <TableRow
                    key={row.Id}
                    style={
                      rowIndex % 2
                        ? { background: "#F9F9F9" }
                        : { background: "white" }
                    }
                  >
                    <TableCell className="table-cell">
                      <Checkbox
                        checked={selectedRows.includes(row.Id)}
                        onChange={(event) =>
                          handleCheckboxChange(
                            row.Id,
                            event,
                            row["Login Id"]
                          )
                        }
                      />
                    </TableCell>
                    <TableCell className="admin_info">{row.Name}</TableCell>
                    <TableCell className="table-cell">{row.Id}</TableCell>
                    <TableCell className="table-cell">
                      {row["Login Id"]}
                    </TableCell>
                    <TableCell className="table-cell">
                      {row["Expiry Date"]}
                    </TableCell>
                    <TableCell className="table-cell">{row.Role}</TableCell>
                    <TableCell className="table-cell">{rowIndex}</TableCell>
                    <TableCell className="table-cell">{rowIndex}</TableCell>
                    <TableCell className="table-cell">Secpod</TableCell>
                    <TableCell className="table-cell"
                      style={{
                        borderRight: "1px solid lightgrey",
                        color: "#2185D0",
                        cursor: "pointer",
                      }}
                      onClick={(event) => handleClickPopover(event)}
                    >
                      <i class="fa fa-info-circle"></i>
                    </TableCell>

                    {renderDynamicCell(row, rowIndex)}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
       
    )}

    

    {/* {isopen && (
      <Modal
        open={isopen}
        slots={{ backdrop: StyledBackdrop }}
        onClose={() => {
          setIsOpen(false);
        }}
      >
        <ModalContent
          style={{ width: "22%", padding: "39px", paddingBottom: "20px" }}
        >
          <span className="user-delete">
            <b>Delete User</b>
          </span>
          <div>Are you sure you want to delete the user?</div>

          {Id.length === 1 ? (
            <div>{Id}?</div>
          ) : (
            <div className="delete">
              {Id.length > 1 &&
                Id.map((user) => <div key={user}>{user}</div>)}
            </div>
          )}
       
          <div className="button">
            <Button
              style={{ backgroundColor: "#E0E1E2", color: "black",textTransform:"none" }}
              onClick={() => setIsOpen(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                DeleteUser();
              }}
              style={{ backgroundColor: "#DB2828", color: "white",textTransform:"none" }}
            >
              Delete
            </Button>
          </div>
        </ModalContent>
      </Modal>
    )} */}

    {/* <Snackbar
      anchorOrigin={{ vertical: "top", horizontal: "right" }}
      open={open}
      onClose={(event, reason) => handleNotificationClose(event, reason)}
      key={vertical + horizontal}
      autoHideDuration={5000}
    >
      {message?.length > 0 && (
        <Alert
          onClose={(event, reason) => {
            handleNotificationClose(event, reason),
              setmanualTrigger((prevState) => prevState + 1);
          }}
          severity={flag ? "success" : "error"}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      )}
    </Snackbar> */}
  </div>
  )
}
export default AdminUsers;
