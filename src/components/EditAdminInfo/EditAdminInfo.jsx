import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import { userActions, getSession } from "../../Config/ConfigService";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button } from "@mui/material";
import clsx from "clsx";
import config from "../../Config/config.json";
import Switch from "@mui/material/Switch";
import "./EditAdminInfo.css";
import CircularProgress from "@mui/material/CircularProgress";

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
    padding: 297px 322px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 80px;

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
function EditAdminInfo({
  isOpen,
  setEditAdmin,
  Name,
  email,
  Role,
  FetchUsers,
  setMessage,
  checked,
  setChecked,
  handleChange,
  setFlag,
  handleNotificationOpen,
  maxSubscriptions,
  setMaxSubscriptions,
  endDate,
  setEndDate,
  organization,
  setOrganization,
  selectedItem,
  fetchData,
}) {
  const [emailId, setEmailId] = useState(email);
  const [name, setName] = useState(Name);
  const [newEmail, setNewEmail] = useState(emailId);
  const [role, setRole] = useState(Role);
  const [loading, setLoading] = useState(false);
  let apiResponse;
  let methodName;
  let parameterset = [];

  const EditUser = async () => {
    const auth = await getSession("getSession");

    if (
      emailId !== undefined &&
      newEmail !== undefined &&
      name !== undefined &&
      organization !== undefined &&
      role !== undefined &&
      maxSubscriptions !== undefined
    ) {
      const request = {
        request: {
          method: "updateUser",
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "id",
                    value: emailId,
                  },
                  {
                    key: "newid",
                    value: newEmail,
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
                    value: emailId,
                  },
                  {
                    key: "role",
                    value: role,
                  },
                  {
                    key: "enddate",
                    value: endDate,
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
      const result = await userActions(request, auth);
      try {
        if (result) {
          const updateUser = result?.data?.response?.results?.result;
          if (Array.isArray(updateUser)) {
            updateUser.forEach((item) => {
              if (item.status === "success") {
                setEditAdmin(false);
                setMessage("User Updated Successfully");
                setFlag(true);
                FetchUsers();
                setEmailId("");
                setNewEmail("");
                setName("");
                setOrganization("");
                setMaxSubscriptions("");
                setRole("");
              } else if (item.status === "fail") {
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

  const getApiKeyStatus = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getApiKeyStatus";
    parameterset = [
      {
        parameter: [
          {
            key: "loginid",
            value: email,
          },
        ],
      },
    ];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res) {
      if (
        res?.data?.response?.results?.result[0]?.reason?.includes("enabled")
      ) {
        setChecked(true);
      } else {
        setChecked(false);
      }
      setLoading(false);
    }
  };

  useEffect(() => {
    getApiKeyStatus();
  }, []);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setEditAdmin(false)}
        >
          <ModalContent>
            <div className="user-delete">
              <b>Update User</b>
            </div>
            <div
              style={{
                position: "absolute",
                top: "52px",
                left: "31px",
                width: "90%",
              }}
            >
              <form style={{ width: "100%" }}>
                <label className="label"><b>Email ID</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                />
                <br />
                <br />

                <label className="label"><b>Name</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
                <br />
                <br />
                <label className="label"><b>Role</b></label>
                <br />
                <div
                  style={{
                    border: "1px solid #C4C4C4",
                    padding: "7px",
                    width: "97.5%",
                    borderRadius: "5px",
                  }}
                >
                  {Role === "ADMIN"
                    ? config.ADMIN
                    : Role === "APPLICATION_USER"
                    ? config.APPLICATION_USER
                    : Role === "SUPERUSER"
                    ? config.SUPERUSER
                    : Role === "ANCOR"
                    ? config.ANCOR
                    : ""}
                </div>
                <br />
                <label className="label"><b>Organization</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                />
                <br />
                <br />
                {(selectedItem === "adminusers" ||
                  selectedItem === "ancorusers") && (
                  <>
                    <div className="switch-div">
                    <span style={{fontSize:"13px"}}><b>API Key Status</b></span>
                      {loading ? (
                        <div>
                          <CircularProgress />
                        </div>
                      ) : (
                        <Switch
                          checked={checked}
                          onChange={handleChange}
                          inputProps={{ "aria-label": "controlled" }}
                        />
                      )}
                    </div>
                    <br />
                  </>
                )}

                <label className="label"><b>Max Subscriptions</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="number"
                  value={maxSubscriptions}
                  onChange={(e) => setMaxSubscriptions(e.target.value)}
                />
                <br />
                <br />
                <label className="label"><b>End Date</b></label>
                <br />
                <input
                  className="input-new-user"
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                />
                <br />
                <br />
              </form>
            </div>

            <div
              style={{
                display: "flex",
                columnGap: "18px",
                position: "absolute",
                top: "93%",
                left: "75%",
              }}
            >
              <Button
                style={{
                  border: "1px solid #23BB2D",
                  color: "black",
                  textTransform: "none",
                  padding: "3px",
                  borderRadius: "4px",
                }}
                onClick={() => setEditAdmin(false)}
              >
                Cancel
              </Button>
              <Button
                onClick={() => EditUser()}
                style={{
                  backgroundColor: "#23BB2D",
                  color: "white",
                  textTransform: "none",
                  padding: "3px",
                  borderRadius: "4px",
                }}
              >
                Update
              </Button>
            </div>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default EditAdminInfo;
