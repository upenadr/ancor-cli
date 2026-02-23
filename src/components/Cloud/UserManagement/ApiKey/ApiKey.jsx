import React, { useState, useEffect } from "react";
import { userActions, getSession } from "../../../../Config/ConfigService";
import Tooltip from "@mui/material/Tooltip";
import Button from "@mui/material/Button";
import ModalTemplate from "../../../utils/Helper";
import config from "../../../../Config/config.json";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
} from "@mui/material";
import "./ApiKey.css";

function ApiKey(props) {
  const [subscriptions, setSubscriptions] = useState("");
  const [accountName, setAccountName] = useState("");
  const [loginId, setLoginId] = useState(props.rowId);
  const [addnew, setAddNew] = useState(false);
  const [addedSubscription, setAddedSubscription] = useState(false);
  const [IsgetSubscription, setIsGetSubscription] = useState(false);
  const [sId, setSId] = useState("");
  const [endDate, setEndDate] = useState("");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  let methodName = "";
  let apiResponse = false;
  let parameterset = [];

  const getSubscriptionKey = async () => {
    apiResponse = true;
    setLoading(true);
    if (props.rowId?.length > 0 && props.rowId !== undefined) {
      methodName = "getsubscriptionkeydetails";
      parameterset = [
        {
          parameter: [
            {
              key: "loginid",
              value: props.rowId,
            },
          ],
        },
      ];
      const result = await props.fetchData(
        methodName,
        parameterset,
        apiResponse
      );
      if (result) {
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
          props.setMessage([{ status: "fail", message: item.reason }]);
        }
      }
    }
  };
  // const RemoveSubscription = async () => {
  //   let request;
  //   if (props.rowId !== undefined)
  //     localStorage.setItem(
  //       "setAuth",
  //       "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakU1TWpRNU1EVTJNREFzSW1wMGFTSTZJbk53TVdwMWR6aDFZMlpwTW5WcVlTSXNJbWx6Y3lJNklqUXpORGRsWkdJM0xURTRNRFV0TkRkbU9TMWlOMkl3TFRsbVlqTXhaVGd5TnpNeE5TSjkubTNmQUV4Y2Y2Sm9td3VRaFlJZnlEWktVeVNaR0NfS28yY2JRRTdCd2xTQ3dzaDZ3cThFTERTcEdIVENfRFZUYkpzYXNIbm42bl8yRm5VMG1QdFY0Wmc="
  //     );
  //   const auth = localStorage.getItem("setAuth");
  //   if (rowId?.length > 0 && rowId !== undefined) {
  //     request = {
  //       request: {
  //         method: "removeSubscriptionKey",
  //         parameters: {
  //           parameterset: [
  //             {
  //               parameter: [
  //                 {
  //                   key: "loginid",
  //                   value: rowId,
  //                 },
  //                 {
  //                   key: "account",
  //                   value: accountName,
  //                 },
  //                 {
  //                   key: "subscriptionId",
  //                   value: sId,
  //                 },
  //               ],
  //             },
  //           ],
  //         },
  //       },
  //     };
  //     const result = await userActions(request, auth);
  //     if (result) {
  //       const removeKey = result?.data?.response?.results?.result;
  //       if (Array.isArray(removeKey)) {
  //         removeKey.forEach((item) => {
  //           if (item.status === "success") {
  //           } else if (item.status === "fail") {
  //           }
  //         });
  //       }
  //     }
  //   }
  // };

  const AddSubscription = async () => {
    apiResponse = false;
    if (props.rowId?.length > 0 && props.rowId !== undefined) {
      methodName = "addSubscriptionKey";
      parameterset = [
        {
          parameter: [
            {
              key: "loginid",
              value: rowId,
            },
            ...(subscriptions.length > 0
              ? [{ key: "subscriptions", value: subscriptions }]
              : []),
            ...(endDate.length > 0 ? [{ key: "enddate", value: endDate }] : []),
          ],
        },
      ];
      const result = await fetchData(methodName, parameterset, apiResponse);
      if (result) {
        props.setSubscriptionStatus(true);
        props.setMessage[
          { status: "success", message: "Successfully added subscription key" }
        ];
        getSubscriptionKey();
      }
    }
  };
  const handleClose = () => {
    props.setApiKey(false);
  };

  useEffect(() => {
    if (props.value === "enabled") {
      props.setChecked(true);
      props.setApiValue(true);
    } else if (props.value === "disabled" || props.value === "unknown") {
      props.setChecked(false);
      props.setApiValue(false);
    }
  }, [props.value]);

  useEffect(() => {
    getSubscriptionKey();
  }, []);

  return (
    <ModalTemplate
      open={props.apiKey}
      handleClose={handleClose}
      // style={{ minWidth: "50%" }}
    >
      <ModalTemplate.Header setOpen={props.setApiKey}>
        {config.subscriptionDetails}
      </ModalTemplate.Header>
      <ModalTemplate.Body>
        <div className="inner-div">
          <Button onClick={() => setAddNew(true)}>
            <span>
              <i
                className="fa fa-plus"
                style={{ color: "white", fontSize: "13px" }}
              ></i>
            </span>
            <span>Add</span>
          </Button>
          <Button>
          <span>
              <i
                className="fa fa-download"
                style={{ color: "white", fontSize: "13px" }}
              ></i>
            </span>
            <span>Download</span>
          </Button>
        </div>
        {addnew && (
          <div className="addnew-div">
            <div><b>
              Please enter the expiry date and number of subscription keys</b>
            </div>
            <form className="form-add">
              <div>
                <div className="form-add-inner-div">
                <label className="label">Expiry Date</label></div>
                <div><input
                  className="input-new-user"
                  type="date"
                  placeholder="expiry date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                /></div>
              </div>
              <div>
                <div className="form-add-inner-div"><label className="label">Subscriptions</label></div>
                <div><input
                  className="input-new-user"
                  type="number"
                  placeholder="number of keys"
                  value={subscriptions}
                  onChange={(e) => setSubscriptions(e.target.value)}
                /></div>
              </div>
              <Button
                onClick={() => AddSubscription()}
                sx={{
                  backgroundColor: "#2185D0",
                  color: "white",
                  textTransfrom: "none !important",
                  padding:"3px !important",borderRadius:"2px"
                }}
              >
                Add Key
              </Button>
            </form>
          </div>
        )}
        <TableContainer className="table-container-api">
          {loading ? (
            <CircularProgress
              style={{ position: "relative", left: "50%", top: "50%" }}
            />
          ) : (
            <Table stickyHeader aria-label="sticky table">
              <TableHead className="table-head-api">
                <TableRow sx={{ fontSize: "13px" }}>
                  {config["subscriptionDetails Table"].map((column) => (
                    <TableCell
                      align={column.align}
                      sx={{
                        width: "8%",
                      }}
                    >
                      <b> {column}</b>
                    </TableCell>
                  ))}
                  <TableCell
                    sx={{
                      width: "5%",
                      textAlign: "end",
                    }}
                  >
                    <b>Actions</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell style={{ padding: "10px" }}>
                      {row.exp_date}
                    </TableCell>
                    <TableCell
                      style={{
                        maxWidth: 300,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        padding: "10px",
                      }}
                    >
                      {row.subs_xml}
                    </TableCell>
                    <TableCell style={{ padding: "10px" }}>
                      <div className="actions-api">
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
                          }}
                        ></i>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </TableContainer>
      </ModalTemplate.Body>
    </ModalTemplate>
  );
}
export default ApiKey;
