import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {userActions } from "../../../../Config/ConfigService";
import { styled, css } from "@mui/system";
import Grid from "@mui/material/Grid";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import Button from "@mui/material/Button";
import "./AdminInformation.css";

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
   
    position: absolute;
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
    top: 100px;
    left: 512px;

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

function AdminInformation({ adminData, isOpen, setAdminInfo }) {
  const propertiesToDisplay = [
    "ID",
    "Role",
    "Name",
    "Organization",
    "User Group",
    "Email",
    "Start Date",
    "End Date",
    "Two Factor Authentication",
    "Multi Factor Authentication",
    "Admin ID",
    "Maximum Subscriptions",
    "In Use Subscriptions",
    "Accounts",
  ];
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal 
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => {
            setAdminInfo(false);
          }}
        >
          <ModalContent  style={{width:"26%",height:"25vh",overflowY:"scroll"}}>
            <div
              style={{
                width: "100%",
                borderBottom: "1px solid #C4C4C4",
                position: "absolute",
                top: "24px",
                left: "0px",
                paddingLeft: "10px",
                display:"flex",
                columnGap:"335px",
                color:"#4E4E4E"
              }}
            >
              {" "}
              <span>
                <b>Admin Details</b>
              </span>
              {/* <span>
              <i className="fa fa-times" style={{fontSize:"20px",color:"#4E4E4E",cursor:"pointer"}} onClick={()=>setAdminInfo(false)}></i>
              </span> */}
            </div>

            {Object.entries(adminData).map(([key, value], index) => (
              <div
                key={key}
                style={{ display: "flex", columnGap: "10px", padding: "5px" }}
              >
                <span>
                  <b>{propertiesToDisplay[index]}:</b>
                </span>
                <span>{value}</span>
              </div>
            ))}

            {/* <div
              style={{
                display: "flex",
                columnGap: "15px",
                left: "250px",
                top: "110px",
                position: "absolute",
              }}
            >
              <Button
                style={{ backgroundColor: "#E0E1E2", color: "black" }}
                // onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button
                // onClick={() => {
                //   DeleteUser();
                // }}
                style={{ backgroundColor: "#DB2828", color: "white" }}
              >
                Delete
              </Button>
            </div> */}
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default AdminInformation;
