import React, { useEffect, useState, useContext } from "react";
import "./AccountUsers.css";
import Tooltip from "@mui/material/Tooltip";
import Header from "../../../Header/Header";
import Sidebar from "../../../Sidebar/Sidebar";
import { userActions, getSession } from "../../../../Config/ConfigService";
import UserTypeContext from "../../../../context/UserTypeContext";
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
import CircularProgress from "@mui/material/CircularProgress";
import SentimentVeryDissatisfiedIcon from "@mui/icons-material/SentimentVeryDissatisfied";

function AccountUsers() {
  const [loading, setLoading] = useState();
  const { adminId } = useContext(UserTypeContext);
  const [accountInfo, setAccountInfo] = useState([]);

  const FetchAccounts = async () => {
    let result;

    const auth = await getSession("getSession");
    const request = {
      request: {
        method: "getadminaccountinfo",
        parameters: {
          parameterset: [
            {
              parameter: [
                {
                  key: "loginid",
                  value: adminId,
                },
              ],
            },
          ],
        },
      },
    };
    result = await userActions(request, auth);
    try {
      if (result) {
        const arr = Object.values(result?.data[0]);

        if (Array.isArray(arr)) {
          if (arr.length > 0) {
            arr.map((item) =>
              item.forEach((data) => {
                setAccountInfo((prev) => [...prev, data.accountinfo]);
              })
            );
          }
        }
      }
    } catch (e) {
      console.log(e, "error");
    }
    setLoading(false);
  };
  function TableCellDate({ row, adminId }) {
    const today = new Date();
    const endDate = new Date(row.enddate);
    const daysDiff = Math.floor((endDate - today) / (1000 * 60 * 60 * 24));

    let color = "inherit";
    let title;
    console.log(daysDiff, "daysdiff");
    if (row.id === adminId) {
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
          key={row.id}
          style={{ color: color }}
        >
          <b>{row.enddate}</b>
        </TableCell>
      </Tooltip>
    );
  }

  useEffect(() => {
    setLoading(true);
    FetchAccounts();
  }, []);

  return (
    <div style={{ width: "100%", position: "absolute" }}>
      <Header />
      <Sidebar />
      {loading ? (
        <div style={{display:"flex",justifyContent:"center",alignItems:"center"}}>
          <CircularProgress />
        </div>
      ) : (
        <div className="container">
          <div className="new-user">
            <div style={{ color: "#6F6F6F", width: "100%" }}>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "24px",
                  display: "flex",
                  width: "100%",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div> Account Users</div>
              </div>
              <div style={{ fontSize: "14px", paddingTop: "3px" }}>
                Manage your accounts and services
              </div>
            </div>
          </div>
          <div style={{ width: "98%", padding: "20px 8px 0px 17px" }}>
            {accountInfo?.length > 0 && accountInfo !== undefined ? (
              <TableContainer
                className="table-container-accounts"
                component={Paper}
              >
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow style={{ background: "#F9F9F9" }}>
                      <TableCell
                        className="table-cell-profile"
                        style={{ width: "20%" }}
                      >
                        <b>Account Id</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "20%" }}
                      >
                        <b>Account Name</b>
                      </TableCell>

                      <TableCell className="table-cell-policy">
                        <b>Email</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "10%" }}
                      >
                        <b>Organization</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "10%" }}
                      >
                        <b>StartDate</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "10%" }}
                      >
                        <b>EndDate</b>
                      </TableCell>

                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "12%" }}
                      >
                        <b>Maximum Subscriptions</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "12%" }}
                      >
                        <b>Services</b>
                      </TableCell>
                      <TableCell
                        className="table-cell-policy"
                        style={{ width: "12%" }}
                      >
                        <b>Agent Autoupgrade</b>
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {accountInfo?.map((row, rowIndex) => (
                      <TableRow
                        key={row.id}
                        style={
                          rowIndex % 2
                            ? { background: "#F9F9F9" }
                            : { background: "white" }
                        }
                      >
                        <TableCell className="table-cell-profile">
                          {row.id}
                        </TableCell>
                        <TableCell className="table-cell-profile">
                          <b>{row.name}</b>
                        </TableCell>
                        <TableCell className="table-cell-profile">
                          {row.email}
                        </TableCell>

                        <TableCell className="table-cell-profile">
                          {row.organization}
                        </TableCell>
                        <TableCell
                          className="table-cell-profile"
                          style={{ color: "#21BA45" }}
                        >
                          <b>{row.startdate}</b>
                        </TableCell>
                        <TableCellDate
                          key={row.id}
                          row={row}
                          adminId={row.id}
                        />

                        <TableCell className="table-cell-profile">
                          {row.maxsubscriptions}
                        </TableCell>
                        <TableCell className="table-cell-profile">
                          cmng soon
                        </TableCell>
                        <TableCell className="table-cell-profile">
                          <div
                            className="agent-style"
                            style={{
                              color:
                                row.agentautoupgrade.toString() === "true" &&
                                "white",
                              backgroundColor:
                                row.agentautoupgrade.toString() === "true"
                                  ? "#21BA45"
                                  : "red",
                            }}
                          >
                            {" "}
                            {row.agentautoupgrade.toString() === "true"
                              ? "Enabled"
                              : "Disabled"}
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            ) : (
              <div className="no-accounts">
                <div> No Accounts Found</div>
                <SentimentVeryDissatisfiedIcon style={{fontSize:"31px"}}/>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export default AccountUsers;
