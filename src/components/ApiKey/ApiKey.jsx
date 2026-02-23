import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { userActions, getSession } from "../../Config/ConfigService";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import Button from "@mui/material/Button";
import Switch from "@mui/material/Switch";
import Divider from "@mui/material/Divider";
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
  CircularProgress,
} from "@mui/material";
import "./ApiKey.css";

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
    padding: 189px 351px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 40px;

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

function ApiKey({
  isOpen,
  setApiKey,
  rowId,
  value,
  message,
  setMessage,
  subscriptionStatus,
  setSubscriptionStatus,
  setApiValue,
  Ischecked,
  setChecked,
  handleChange,
  role,
  setFlag,
  handleNotificationOpen,
}) {
  const [subscriptions, setSubscriptions] = useState("");
  const [accountName, setAccountName] = useState("");
  const [loginId, setLoginId] = useState(rowId);
  const [addnew, setAddNew] = useState(false);
  const [addedSubscription, setAddedSubscription] = useState(false);
  const [IsgetSubscription, setIsGetSubscription] = useState(false);
  const [sId, setSId] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);

  let columns = ["Expiry Date", "API Keys"];
  // let rows = [];

  const getSubscriptionKey = async () => {
    setLoading(true);
    let request;
    const auth = await getSession("getSession");
    if (rowId?.length > 0 && rowId !== undefined) {
      request = {
        request: {
          method: "getsubscriptionkeydetails",
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: rowId,
                  },
                ],
              },
            ],
          },
        },
      };
      const result = await userActions(request, auth);

      if (result) {
        console.log(result, "result");
        if (result.status === 200) {
          const subscriptionData = result?.data?.subscriptionKeyDetails;
          if (Array.isArray(subscriptionData)) {
            setIsGetSubscription(true);
            subscriptionData.forEach((item) => {
              setRows((prev) => [...prev, item]);
              setLoading(false);
            });
          }
        } else {
          setMessage(item.reason);
        }

        // handleNotificationOpen({
        //   vertical: "top",
        //   horizontal: "right",
        //   open: true,
        // })();
      }
    }
  };
  console.log(rows, "rows");
  const RemoveSubscription = async () => {
    let request;
    if (rowId !== undefined) console.log(rowId, "id");
    localStorage.setItem(
      "setAuth",
      "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakU1TWpRNU1EVTJNREFzSW1wMGFTSTZJbk53TVdwMWR6aDFZMlpwTW5WcVlTSXNJbWx6Y3lJNklqUXpORGRsWkdJM0xURTRNRFV0TkRkbU9TMWlOMkl3TFRsbVlqTXhaVGd5TnpNeE5TSjkubTNmQUV4Y2Y2Sm9td3VRaFlJZnlEWktVeVNaR0NfS28yY2JRRTdCd2xTQ3dzaDZ3cThFTERTcEdIVENfRFZUYkpzYXNIbm42bl8yRm5VMG1QdFY0Wmc="
    );
    const auth = localStorage.getItem("setAuth");
    if (rowId?.length > 0 && rowId !== undefined) {
      request = {
        request: {
          method: "removeSubscriptionKey",
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: rowId,
                  },
                  {
                    key: "account",
                    value: accountName,
                  },
                  {
                    key: "subscriptionId",
                    value: sId,
                  },
                ],
              },
            ],
          },
        },
      };
      const result = await userActions(request, auth);
      if (result) {
        const removeKey = result?.data?.response?.results?.result;
        if (Array.isArray(removeKey)) {
          removeKey.forEach((item) => {
            if (item.status === "success") {
              console.log("success");
            } else if (item.status === "fail") {
              console.log("failed");
            }
          });
        }
      }
    }
  };

  const AddSubscription = async () => {
    let request;
    const auth = await getSession("getSession");
    if (rowId?.length > 0 && rowId !== undefined) {
      request = {
        request: {
          method: "addSubscriptionKey",
          parameters: {
            parameterset: [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: rowId,
                  },
                  ...(subscriptions.length > 0
                    ? [{ key: "subscriptions", value: subscriptions }]
                    : []),
                  ...(endDate.length > 0
                    ? [{ key: "enddate", value: endDate }]
                    : []),
                ],
              },
            ],
          },
        },
      };
      const result = await userActions(request, auth);
      if (result) {
        const addKey = result?.data?.response?.results?.result;
        if (Array.isArray(addKey)) {
          addKey.forEach((item) => {
            if (item.status === "success") {
              setSubscriptionStatus(true);
              setMessage("Successfully Added Subscription");
              setFlag(true);
              getSubscriptionKey();
            } else if (item.status === "fail") {
              setMessage(item.reason);
            }
            handleNotificationOpen({
              vertical: "top",
              horizontal: "right",
              open: true,
            })();
          });
        }
      }
    }
  };

  useEffect(() => {
    if (value === "enabled") {
      setChecked(true);
      setApiValue(true);
    } else if (value === "disabled" || value === "unknown") {
      setChecked(false);
      setApiValue(false);
    }
  }, [value]);

  useEffect(() => {
    getSubscriptionKey();
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => {
            setApiKey(false);
          }}
        >
          <ModalContent>
            <div
              className="user-delete"
              style={{ display: "flex", columnGap: "496px" }}
            >
              <span>
                <b>API Key Management</b>
              </span>

              <span>
                <i
                  className="fa fa-times"
                  style={{
                    fontSize: "19px",
                    paddingRight: "14px",
                    cursor: "pointer",
                  }}
                  onClick={() => setApiKey(false)}
                ></i>
              </span>
            </div>

            <div className="container-div">
              {addnew && (
                <div className="addnew-div">
                  <div
                    style={{
                      position: "absolute",
                      fontSize: "15px",
                      left: "10px",
                      width: "98%",
                    }}
                  >
                    <b>
                      Please enter the expiry date and number of subscription
                      keys you want to create
                    </b>
                  </div>
                  <div
                    style={{
                      position: "absolute",
                      top: "40px",
                      left: "10px",
                      width: "98%",
                    }}
                  >
                    <form className="form-add">
                      <span>
                        <label style={{ fontSize: "13px" }}>Expiry Date</label>
                        <input
                          className="input-api-key"
                          type="date"
                          placeholder="expiry date"
                          value={endDate}
                          onChange={(e) => setEndDate(e.target.value)}
                        />
                      </span>
                      <span>
                        <label style={{ fontSize: "13px" }}>
                          Subscriptions
                        </label>
                        <input
                          className="input-api-key"
                          type="number"
                          placeholder="number of keys"
                          value={subscriptions}
                          onChange={(e) => setSubscriptions(e.target.value)}
                        />
                      </span>
                      <span>
                        <Button
                          onClick={() => AddSubscription()}
                          style={{
                            backgroundColor: "#2185D0",
                            color: "white",
                            padding: "2px",
                            textTransform: "none",
                          }}
                        >
                          Add
                        </Button>
                      </span>
                    </form>
                  </div>
                </div>
              )}
              <div
                className="inner-div"
                style={{
                  width: "100%",
                }}
              >
                <span className="addnew" onClick={() => setAddNew(true)}>
                  <i
                    class="fa fa-plus"
                    style={{ fontSize: "12px", cursor: "pointer" }}
                    title="Add Subscription Key"
                  ></i>
                  <span style={{ paddingtop: "2px" }}>Add</span>
                </span>
                {IsgetSubscription && (
                  <span style={{ padding: "10px" }}>
                    <i
                      class="fa fa-download"
                      title="Download API Key"
                      style={{ fontSize: "17px", cursor: "pointer" }}
                    ></i>
                  </span>
                )}
              </div>
              {loading ? (
                <div
                  style={{ position: "absolute", left: "50%", top: "150px" }}
                >
                  <CircularProgress />
                </div>
              ) : (
                <div className="cont-div">
                  <TableContainer className="table-container-api">
                    <Table stickyHeader aria-label="sticky table">
                      <TableHead className="table-head-api">
                        <TableRow>
                          {columns.map((column) => (
                            <TableCell
                              align={column.align}
                              style={{
                                fontSize: "13px",
                                width: "8%",
                                border: "2px solid #F9F9F9",
                                backgroundColor: "#F9F9F9",
                                padding: "4px",
                                fontSize: "13px",
                              }}
                            >
                              <b> {column}</b>
                            </TableCell>
                          ))}
                          <TableCell
                            style={{
                              width: "5%",
                              fontSize: "13px",
                              border: "2px solid #F9F9F9",
                              backgroundColor: "#F9F9F9",
                              padding: "4px",
                              textAlign: "end",
                              fontSize: "13px",
                            }}
                          >
                            <b>Actions</b>
                          </TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {rows.map((row, index) => (
                          <TableRow key={index}>
                            <TableCell
                              style={{ padding: "10px", fontSize: "13px" }}
                            >
                              {row.exp_date}
                            </TableCell>
                            <TableCell
                              style={{
                                maxWidth: 300,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                padding: "10px",
                                fontSize: "13px",
                              }}
                            >
                              {row.subs_xml}
                            </TableCell>
                            <TableCell style={{ padding: "10px" }}>
                              <div
                                style={{
                                  display: "flex",
                                  columnGap: "19px",
                                  justifyContent: "flex-end",
                                }}
                              >
                                <i
                                  title="delete"
                                  className="fa fa-trash"
                                  style={{ color: "red" }}
                                ></i>

                                <i
                                  title="copy"
                                  className="fa fa-clone"
                                  style={{
                                    color: "black",
                                    cursor: "pointer",
                                    fontSize: "13px",
                                  }}
                                ></i>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </div>
              )}
              {/* <div>
              <Button
                  style={{
                    backgroundColor: "#E0E1E2",
                    color: "black",
                 
                    textTransform: "none",
                  }}
                  onClick={() => setApiKey(false)}
                >
                  Cancel
                </Button>
                </div> */}
            </div>
          </ModalContent>
        </Modal>
      )}

      {/* {message?.length > 0 && (!subscriptionStatus || IsgetSubscription) && (
        <Snackbar
          anchorOrigin={{ vertical: "top", horizontal: "right" }}
          open={open}
          onClose={(event, reason) => handleNotificationClose(event, reason)}
          key={vertical + horizontal}
          autoHideDuration={5000}
        >
          <Alert
            onClose={(event, reason) => handleNotificationClose(event, reason)}
            severity={IsgetSubscription ? "success" : "error"}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        </Snackbar>
      )} */}
    </div>
  );
}
export default ApiKey;
