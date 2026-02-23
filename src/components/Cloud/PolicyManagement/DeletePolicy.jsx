import React, { useState,useContext } from "react";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button, CircularProgress, Tooltip } from "@mui/material";
import { styled, css } from "@mui/system";
import PropTypes from "prop-types";
import clsx from "clsx";
import ErrorIcon from "@mui/icons-material/Error";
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
    width: 40%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;
  `
);
function DeletePolicy({
  pName,
  FetchPolicies,
  fetchData,
  setIsDelete,
  isDelete,setMessage
}) {
  let apiResponse;
  let methodName;
  let parameterset;
  const [showPassword, setshowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [deleteLoader, setDeleteLoader] = useState(false);
  const { validatePassword } = useContext(ValidatePasswordContext);

  const DeletePolicy = async () => {
    apiResponse = false;
    methodName = "deletePolicy";
    if (pName?.length > 0) {
      parameterset = [
        {
          parameter: [
            {
              key: "policyname",
              value: pName,
            },
          ],
        },
      ];

      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setMessage([{
          "status": "success",
          "message": "Policy Deleted Successfully",
        }]);
        setIsDelete(false);
        FetchPolicies();
      }
    }
  };
  const PasswordValidate = async () => {
    setDeleteLoader(true);
    if (password?.length > 0) {
      const result = await validatePassword(password);
      if (result) {
        DeletePolicy();
      }
      setDeleteLoader(false);
    }
  };
  return (
    <Modal
      open={isDelete}
      slots={{ backdrop: StyledBackdrop }}
      onClose={() => {
        setIsDelete(false);
      }}
    >
      <ModalContent>
        <div className="title-dlt-common">
          <b>Delete Policy</b>
        </div>
        <div className="delete-main">
          <div style={{ fontSize: "16px" }}>
            <b>Are you sure?</b>
          </div>
          <div style={{ paddingTop: "9px" }}>
            You are about to delete this policy,this action cannot be undone:
          </div>
          <div className="delete">
            <div className="delete-icon">
              <ErrorIcon
                style={{
                  color: "red",
                  fontSize: "14px",
                  cursor: "pointer",
                }}
              />
              <span>{pName && pName}</span>
            </div>
          </div>
          <div style={{ paddingTop: "12px" }}>
            <div style={{ paddingBottom: "10px" }}>
              Please enter your password to delete the selected user
            </div>
            <form style={{ width: "62%" }}>
              <div style={{ paddingBottom: "3px" }}>
                <label>
                  <b>Enter Your Password(*)</b>
                </label>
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
              onClick={() => setIsDelete(false)}
            >
              Cancel
            </Button>
            <Button
              onClick={() => {
                PasswordValidate();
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
  );
}
export default DeletePolicy;
