import React, { useState, useEffect, useContext } from "react";
import PropTypes from "prop-types";
import "./NewUser.css";
import { userActions, getSession } from "../../Config/ConfigService";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button } from "@mui/material";
import Switch from "@mui/material/Switch";
import clsx from "clsx";
import CircularProgress from "@mui/material/CircularProgress";
import UserTypeContext from "../../context/UserTypeContext";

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
    padding: 355px 322px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 13px;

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
function NewUser({
  isOpen,
  setModalOpen,
  FetchUsers,
  setMessage,
  setFlag,
  handleNotificationOpen,
  selectedItem,
}) {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const { userType } = useContext(UserTypeContext);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState("");
  const [maxSubscriptions, setMaxSubscriptions] = useState("");
  const [endDate, setEndDate] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [optionValue, setOptionValue] = useState("");
  const [loader, setLoader] = useState(false);

  const options = [
    { value: "adminusers", label: "Admin" },
    { value: "ancorusers", label: "InHouse Server" },
    { value: "otherusers", label: "Super User" },
    { value: "applicationusers", label: "Application" },
  ];

  const AddUser = async () => {
    setLoader(true);
    let user_role;
    let request;
    const auth = await getSession("getSession");
    if (password === confirmPassword) {
      if (
        loginId !== undefined &&
        name !== undefined &&
        password !== undefined &&
        organization !== undefined &&
        role !== undefined &&
        maxSubscriptions !== undefined
      ) {
        if (role === "Admin" || role === "Super User") {
          if (role === "Super User") {
            user_role = "SUPERUSER";
          } else {
            user_role = "ADMIN";
          }
          request = {
            request: {
              method: "addUser",
              parameters: {
                parameterset: [
                  {
                    parameter: [
                      {
                        key: "id",
                        value: loginId,
                      },
                      {
                        key: "password",
                        value: password,
                      },
                      {
                        key: "name",
                        value: name,
                      },
                      {
                        key: "organization",
                        value: organization,
                      },
                      {
                        key: "email",
                        value: loginId,
                      },
                      {
                        key: "role",
                        value: user_role,
                      },
                      {
                        key: "maxsubscriptions",
                        value: maxSubscriptions,
                      },
                      {
                        key: "enddate",
                        value: endDate,
                      },
                    ],
                  },
                ],
              },
            },
          };
        } else if (role === "Application") {
          console.log(role, "role");
          user_role = "APPLICATION_USER";
          request = {
            request: {
              method: "addUser",
              parameters: {
                parameterset: [
                  {
                    parameter: [
                      {
                        key: "id",
                        value: loginId,
                      },
                      {
                        key: "password",
                        value: password,
                      },
                      {
                        key: "name",
                        value: name,
                      },
                      {
                        key: "organization",
                        value: organization,
                      },
                      {
                        key: "email",
                        value: loginId,
                      },
                      {
                        key: "role",
                        value: user_role,
                      },
                      {
                        key: "maxsubscriptions",
                        value: maxSubscriptions,
                      },
                    ],
                  },
                ],
              },
            },
          };
        } else if (role === "InHouse Server") {
          request = {
            request: {
              method: "addServerAccount",
              parameters: {
                parameterset: [
                  {
                    parameter: [
                      {
                        key: "loginid",
                        value: loginId,
                      },
                      {
                        key: "password",
                        value: password,
                      },
                      {
                        key: "name",
                        value: name,
                      },
                      {
                        key: "organization",
                        value: organization,
                      },
                      {
                        key: "emailid",
                        value: loginId,
                      },

                      {
                        key: "subscriptions",
                        value: maxSubscriptions,
                      },
                      {
                        key: "enddate",
                        value: endDate,
                      },
                    ],
                  },
                ],
              },
            },
          };
        }
        const result = await userActions(request, auth);
        if (result) {
          const addUser = result?.data?.response?.results?.result;
          if (Array.isArray(addUser)) {
            addUser.forEach((item) => {
              if (item.status === "success") {
                setModalOpen(false);
                setMessage("User Added Successfully");
                setFlag(true);
                FetchUsers();
                setLoader(false);
              } else if (item.status === "fail") {
                setLoader(false);
                setMessage(item.reason);
              }
            });
          }
        }
      }
    } else {
      setMessage("Incorrect Password ");
    }
    handleNotificationOpen({
      vertical: "top",
      horizontal: "right",
      open: true,
    })();
  };

  useEffect(() => {
    options.forEach((option) => {
      if (option.value === selectedItem) {
        setOptionValue(option.label);
        setRole(option.label);
      }
    });
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal
          className="modal"
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setModalOpen(false)}
        >
          <ModalContent>
            <div className="user-delete">
              <b>Add User</b>
            </div>

            <div
              style={{
                position: "absolute",
                top: "52px",
                left: "31px",
                width: "89%",
              }}
            >
              <form style={{ width: "100%" }}>
                <label className="label">
                  <b>Name *</b>
                </label>
                <br />
                <input
                  className="input-new-user"
                  type="text"
                  placeholder="Name"
                  value={name}
                  required
                  onChange={(e) => setName(e.target.value)}
                  style={{ top: "25px" }}
                />
                <br />
                <br />
                <label className="label"><b>Email ID *</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="email"
                  placeholder="abc@secpod.com"
                  value={loginId}
                  required
                  onChange={(e) => setLoginId(e.target.value)}
                />
                <br />
                <br />

                <label className="label"><b>Password *</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="password"
                  placeholder="Password"
                  value={password}
                  required
                  onChange={(e) => setPassword(e.target.value)}
                />
                <br />
                <br />
                <label className="label"><b>Confirm Password *</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="password"
                  placeholder="Confirm Password"
                  value={confirmPassword}
                  required
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
                <br />
                <br />
                <label className="label"><b>Role *</b></label>
                <br />
                <div
                  style={{
                    border: "1px solid #C4C4C4",
                    padding: "7px",
                    width: "97.5%",
                    borderRadius: "5px",
                  }}
                >
                  {optionValue}
                </div>
                <br />

                <label className="label"><b>Organization *</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="text"
                  value={organization}
                  required
                  onChange={(e) => setOrganization(e.target.value)}
                />
                <br />
                <br />
                {(selectedItem === "adminusers" ||
                  selectedItem === "ancorusers") &&
                  userType === "cloud" && (
                    <>
                      <div
                       className="switch-div"
                      >
                        <span style={{fontSize:"13px"}}><b>API Key Status</b></span>
                        <Switch
                          checked={false}
                          inputProps={{ "aria-label": "controlled" }}
                        />
                      </div>
                      <br />
                    </>
                  )}

                <label className="label"><b>Max Subscriptions *</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="number"
                  value={maxSubscriptions}
                  required
                  onChange={(e) => setMaxSubscriptions(e.target.value)}
                />
                <br />
                <br />
                {(role === "Admin" ||
                  role === "InHouse Server" ||
                  role === "Super User") && (
                  <>
                    <label className="label"><b>End Date *</b></label>

                    <br />
                    <input
                      className="input-new-user"
                      type="date"
                      value={endDate}
                      placeholder="yyyy-mm-dd"
                      required
                      onChange={(e) => setEndDate(e.target.value)}
                    />
                  </>
                )}
              </form>
            </div>
            <div
              style={{
                display: "flex",
                columnGap: "18px",
                position: "absolute",
                top: "94%",
                left: "75%",
              }}
            >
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
                onClick={AddUser}
                style={{
                  backgroundColor: "#23BB2D",
                  color: "white",
                  textTransform: "none",
                  padding: "3px",
                  borderRadius: "4px",
                }}
              >
                Create
              </Button>
            </div>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default NewUser;
