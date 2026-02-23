import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { userActions } from "../../../../Config/ConfigService";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import Snackbar from "@mui/material/Snackbar";
import { Button } from "@mui/material";
import clsx from "clsx";
import Alert from "@mui/material/Alert";
import "./UpdatePassword.css";
import { ModalTitle } from "react-bootstrap";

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
      width:30%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;


    & .modal-title {
      margin: 0;
      line-height: 1.5rem;
      margin-bottom: 8px;
     border-bottom:1px solid grey;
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

function UpdatePassword({
  isOpen,
  setUpdatePassword,
  LoginId,
  setLoginId,
  message,
  setMessage,
  setIsUpdate,
  isupdate,
  selectedRows,
  Id,
  setId,
  setFlag,
  handleNotificationOpen,
}) {
  // const [state, setState] = useState({
  //   vertical: "top",
  //   horizontal: "center",
  //   open: false,
  // });
  // const { vertical, horizontal, open } = state;
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setshowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  // const handleNotificationOpen = (newState) => () => {
  //   setState({ ...newState, open: true });
  // };

  // const handleNotificationClose = (event, reason) => {
  //   console.log(event, reason);
  //   if (reason === "clickaway") {
  //     return;
  //   }
  //   setState({ ...state, open: false });
  // };
  const PasswordUpdate = async () => {
    const auth=await getSession("getSession");
    if (Id?.length > 0 && password === confirmPassword) {
      const parametersets = [];
      for (var i = 0; i < Id.length; i++) {
        const parameterset = {
          parameter: [
            { key: "id", value: Id[i] },
            { key: "password", value: password },
          ],
        };
        parametersets.push(parameterset);
      }
      const request = {
        request: {
          method: "updatePassword",
          parameters: {
            parameterset: parametersets,
          },
        },
      };

      const result = await userActions(request, auth);

      if (result) {
        const updateData = result?.data?.response?.results?.result;

        if (Array.isArray(updateData)) {
          updateData.forEach((item) => {
            if (item.status === "success") {
              setMessage("Password updated successfully");
              setFlag(true);
              setUpdatePassword(false);
              setConfirmPassword("");
              setPassword("");
              setId("");
            } else if (item.status === "fail") {
              setMessage(item.reason);
            }
          });
        }
      }
    } else if (password !== confirmPassword) {
      setMessage("Incorrect Password");
    }
    handleNotificationOpen({
      vertical: "top",
      horizontal: "right",
      open: true,
    })();
  };

  useEffect(() => {
    if (!isOpen) {
      setId("");
    }
  }, [isOpen]);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setUpdatePassword(false)}
        >
        
          <ModalContent>
          <ModalTitle
              style={{
                borderBottom: "1px solid #C4C4C4",
                width: "100%",
                padding: "7px",
                paddingLeft: "15px",
              }}
            >
              <b>Update Password</b>
            </ModalTitle>

       
           
              <form style={{padding:"15px"}}>
             
                <label><b>New Password *</b></label>
                <br />

                <div
                  className="div-password"
                >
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
          

                <label><b>Confirm Password *</b></label>
                <br />

                <div
                  className="div-password"
                >
                  <input
                  className="input-password"
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="confirm password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                  />
                  {showConfirmPassword ? (
                    <i
                      class="fa fa-eye"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowConfirmPassword(false)}
                    ></i>
                  ) : (
                    <i
                      class="fa fa-eye-slash"
                      style={{ cursor: "pointer" }}
                      onClick={() => setShowConfirmPassword(true)}
                    ></i>
                  )}
                </div>
                </form>
            

                <div
              style={{
                display: "flex",
                columnGap: "18px",
                justifyContent: "flex-end",
                padding: "12px",
              }}
            >
                  <Button
                    style={{
                      backgroundColor: "white",
                      color: "black",
                      textTransform: "none",
                      border:"1px solid #23BB2D",
                      borderRadius: "4px", padding: "3px",
                    }}
                    onClick={() => setUpdatePassword(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    onClick={() => PasswordUpdate()}
                    style={{
                      backgroundColor: "#23BB2D",
                      color: "white",
                      textTransform: "none", padding: "3px",
                    }}
                  >
                    Update
                  </Button>
                </div>
                {/* {isupdate && (
                  <div
                    style={{
                      position: "relative",
                      marginTop: "10px",
                      overflowY: "scroll",
                      height: "10vh",
                    }}
                  >
                    {Id?.length > 0 &&
                      Id.map((user) => (
                        <div key={user} style={{ paddingTop: "5px" }}>
                          Updated Password for - {user}
                        </div>
                      ))}
                  </div>
                )} */}
         

          
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default UpdatePassword;
