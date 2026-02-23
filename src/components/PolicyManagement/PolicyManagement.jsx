import React, { useState, useEffect } from "react";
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
import "./PolicyManagement.css";
import PropTypes from "prop-types";
import { styled, css } from "@mui/system";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import ErrorIcon from "@mui/icons-material/Error";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import NewPolicy from "../PolicyManagement/NewPolicy/NewPolicy";
import PolicyDetails from "./PolicyDetails/PolicyDetails";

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
    padding: 184px 221px;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;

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

function PolicyManagement({ fetchData, setMessage, setFlag }) {
  let apiResponse;
  let methodName;
  let parameterset = [];
  const [policyDetails, setPolicyDetails] = useState([]);
  const [loading, setLoading] = useState();
  const [addNew, setAddNew] = useState(false);
  const [policy_details, setPolicy_details] = useState(false);
  const [pName, setPName] = useState("");
  const [isDelete, setIsDelete] = useState(false);
  const [isClone, setIsClone] = useState(false);
  const [targetPolicy, setTargetPolicy] = useState("");
  const [policyDesc, setPolicyDesc] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setshowPassword] = useState(false);

  const FetchPolicies = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getPolicyDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    if (res) {
      setPolicyDetails(res.data.policyDetails);
      setLoading(false);
    }
  };

  const DeletePolicies = async () => {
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
        setMessage("Policy Deleted Successfully");
        setFlag(true);
        setIsDelete(false);
        FetchPolicies();
      }
    }
  };

  const ClonePolicy = async () => {
    apiResponse = false;
    methodName = "clonePolicy";
    if (pName?.length > 0) {
      parameterset = [
        {
          parameter: [
            {
              key: "source",
              value: pName,
            },
            {
              key: "target",
              value: pName,
            },
          ],
        },
      ];

      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setMessage("Policy Deleted Successfully");
        setFlag(true);
        setIsDelete(false);
        FetchPolicies();
      }
    }
  };

  useEffect(() => {
    FetchPolicies();
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {loading ? (
        <div style={{ position: "absolute", left: "50%", top: "300px" }}>
          <CircularProgress />
        </div>
      ) : (
        <div className="container">
          <div className="new-user" title="add policy">
            <div style={{ color: "#6F6F6F" }}>
              <div style={{ fontWeight: 700, fontSize: "24px" }}>
                Policy Management
              </div>
              <div style={{ fontSize: "14px" }}>
                Manage user policy preferences
              </div>
            </div>

            <div onClick={() => setAddNew(true)}>
              <div
                style={{
                  display: "flex",
                  columnGap: "5px",
                  alignItems: "center",
                }}
              >
                <i
                  class="fa fa-plus-square"
                  style={{ color: "#54A1DB", fontSize: "15px" }}
                ></i>

                <span className="newuser_icon">
                  <b>New Policy</b>
                </span>
              </div>
            </div>
          </div>
          {policyDetails?.length>0 && policyDetails !==undefined &&(
          <TableContainer className="table-container-policy" component={Paper}>
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow style={{ background: "#F9F9F9" }}>
                  <TableCell
                    style={{ width: "10%" }}
                    className="table-cell-policy"
                  ></TableCell>

                  <TableCell
                    className="table-cell-policy"
                    style={{ width: "0%" }}
                  >
                    <b>Policy Name</b>
                  </TableCell>

                  <TableCell className="table-cell-policy">
                    <b>Policy Description</b>
                  </TableCell>
                  <TableCell
                    className="table-cell-policy"
                    style={{ width: "10%" }}
                  >
                    <b>Policy Details</b>
                  </TableCell>

                  <TableCell
                    className="table-cell-policy"
                    style={{ width: "12%" }}
                  >
                    <b>Actions</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {policyDetails?.map((row, rowIndex) => (
                  <TableRow
                    key={row.policyname}
                    style={
                      rowIndex % 2
                        ? { background: "#F9F9F9" }
                        : { background: "white" }
                    }
                  >
                    <TableCell className="table-cell-policy-head">
                      {rowIndex + 1}
                    </TableCell>
                    <TableCell className="table-cell-policy">
                      {row.policyname}
                    </TableCell>
                    <TableCell className="table-cell-policy">
                      {row.policydesc}
                    </TableCell>
                    <TableCell
                      className="table-cell-policy-head"
                      style={{
                        borderRight: "1px solid lightgrey",
                        color: "#2185D0",
                      }}
                    >
                      <i
                        class="fa fa-info-circle"
                        style={{
                          color: "#2185D0",

                          cursor: "pointer",
                        }}
                        onClick={() => {
                          setPolicy_details(true),
                            setPName(row.policyname),
                            setPolicyDesc(row.policydesc);
                        }}
                      ></i>
                    </TableCell>
                    <TableCell className="table-cell-policy">
                      <div className="policy-actions">
                        <i
                          className="fa fa-trash"
                          title="delete"
                          id="icon-table"
                          style={{ color: "red", fontSize: "14px" }}
                          onClick={() => {
                            setIsDelete(true), setPName(row.policyname);
                          }}
                        ></i>
                        <i
                          className="fa fa-clone"
                          title="clone"
                          id="icon-table"
                          style={{ color: "#2185D0", fontSize: "14px" }}
                          onClick={() => {
                            setIsClone(true), setPName(row.policyname);
                          }}
                        ></i>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          )}
          {isDelete && (
            <Modal
              open={isDelete}
              slots={{ backdrop: StyledBackdrop }}
              onClose={() => {
                setIsDelete(false);
              }}
            >
              <ModalContent>
                <div className="user-delete">
                  <b>Delete Policy</b>
                </div>
                <div className="delete-main">
                  <div style={{ fontSize: "16px" }}>
                    <b>Are you sure?</b>
                  </div>
                  <div style={{ paddingTop: "9px" }}>
                    You are about to delete this policy,this action cannot be
                    undone:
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
                  <div style={{ position: "absolute", top: "160px" }}>
                    <div style={{ paddingBottom: "10px" }}>
                      <b>Please enter your password to delete the selected policy</b>
                    </div>
                    <form style={{ width: "95%" }}>
                      <label>Enter Your Password(*)</label>
                      <br />
                      <div
                        style={{
                          display: "flex",
                          columnGap: "30px",
                          border: "1px solid #C4C4C4",
                          borderRadius: "2px",
                          alignItems: "center",
                          justifyContent: "flex-end",
                          position: "relative",
                          padding: "5px",
                        }}
                      >
                        <input
                          className="input-password"
                          type={showPassword ? "text" : "password"}
                          placeholder="password"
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
                        backgroundColor: "white",
                        color: "black",
                        textTransform: "none",
                        padding: "3px",
                        borderRadius: "4px",
                      }}
                      onClick={() => setIsDelete(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      onClick={() => {
                        DeletePolicies();
                      }}
                      style={{
                        backgroundColor: "#DB2828",
                        color: "white",
                        textTransform: "none",
                        padding: "3px",
                        borderRadius: "4px",
                      }}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </ModalContent>
            </Modal>
          )}
          {isClone && (
            <Modal
              open={isClone}
              slots={{ backdrop: StyledBackdrop }}
              onClose={() => {
                setIsClone(false);
              }}
            >
              <ModalContent className="modal-policy">
              <div className="user-delete">
                  <b>Clone Policy</b>
                </div>
                <div
                  style={{
                    position: "absolute",
                    top: "66px",
                    left: "31px",
                    width: "90%",
                  }}
                >
                  <form>
                    <label>Source Policy (*)</label>
                    <br />

                    <div
                      style={{ border: "1px solid #C4C4C4", padding: "5px" }}
                    >
                      {pName}
                    </div>

                    <br />

                    <label>Target Policy (*)</label>
                    <br />
                    <input
                      type="text"
                      placeholder="enter the target policy name"
                      value={targetPolicy}
                      required
                      onChange={(e) => setTargetPolicy(e.target.value)}
                      className="input-new-user"
                      style={{ top: "25px" }}
                    />
                    <br />
                    <br />

                    <div
                      style={{
                        display: "flex",
                        columnGap: "18px",
                        paddingLeft: "363px",
                        paddingTop: "22px",
                      }}
                    >
                      <Button
                        style={{
                          backgroundColor: "white",
                          border: "1px solid #23BB2D",
                          color: "black",
                          textTransform: "none",
                          padding: "3px",
                  borderRadius: "4px",
                        }}
                        onClick={() => setIsClone(false)}
                      >
                        Cancel
                      </Button>
                      <Button
                        onClick={() => ClonePolicy()}
                        style={{
                          backgroundColor: "#23BB2D",
                          color: "white",
                          textTransform: "none",
                          padding: "3px",
                          borderRadius: "4px",
                        }}
                      >
                        Clone
                      </Button>
                    </div>
                  </form>
                </div>
              </ModalContent>
            </Modal>
          )}
          {addNew && (
            <NewPolicy
              addNew={addNew}
              setAddNew={setAddNew}
              fetchData={fetchData}
              setMessage={setMessage}
              setFlag={setFlag}
              FetchPolicies={FetchPolicies}
            />
          )}
          {policy_details && pName?.length > 0 && (
            <PolicyDetails
              pName={pName}
              policy_details={policy_details}
              setPolicy_details={setPolicy_details}
              fetchData={fetchData}
              policyDesc={policyDesc}
            />
          )}
        </div>
      )}
    </div>
  );
}
export default PolicyManagement;
