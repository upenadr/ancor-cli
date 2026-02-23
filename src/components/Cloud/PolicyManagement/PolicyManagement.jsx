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
import { ModalTitle } from "react-bootstrap";
import PropTypes from "prop-types";
import Tooltip from "@mui/material/Tooltip";
import { styled, css } from "@mui/system";
import Button from "@mui/material/Button";
import { Modal as BaseModal } from "@mui/base/Modal";
import clsx from "clsx";
import NewPolicy from "../PolicyManagement/NewPolicy/NewPolicy";
import PolicyDetails from "./PolicyDetails/PolicyDetails";
import DeletePolicy from "./DeletePolicy";
import "../..//../assets/fontawesome/css/all.min.css";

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
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 30%;
    width: 33%;

    & .modal-title {
      margin: 0;
      line-height: 1.5rem;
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
  const [cloneLoader, setCloneLoader] = useState(false);

  const FetchPolicies = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getPolicyDetails";
    parameterset = [];
    const res = await fetchData(methodName, parameterset, apiResponse);
    console.log(res, "res");
    if (res && res.status !== "fail") {
      setPolicyDetails(res.data.policyDetails);
      setLoading(false);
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
              value: targetPolicy,
            },
          ],
        },
      ];

      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setMessage([
          { "status": "success", "message": "Policy cloned Successfully" }
        ]);
      }
    }
  };

  useEffect(() => {
    FetchPolicies();
  }, []);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      <div className="container">
        <div className="new-user">
          <div style={{ color: "#6F6F6F" }}>
            <div style={{ fontWeight: 700, fontSize: "24px" }}>
              Policy Management
            </div>
            <div style={{ fontSize: "14px", paddingTop: "3px" }}>
              Manage user policy preferences
            </div>
          </div>

          <div onClick={() => setAddNew(true)}>
            <div className="new-user-div">
              <i
                class="fa fa-plus-square"
                style={{ color: "#54A1DB", fontSize: "15px" }}
              ></i>
              <Tooltip title="add policy">
                <span className="newuser_icon">
                  <b>New Policy</b>
                </span>
              </Tooltip>
            </div>
          </div>
        </div>
        {loading ? (
          <div style={{ display: "flex", justifyContent: "center" }}>
            <CircularProgress />
          </div>
        ) : (
          <>
            {policyDetails?.length > 0 && policyDetails !== undefined && (
              <TableContainer className="table-container" component={Paper}>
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
          </>
        )}
        {isDelete && pName && (
          <DeletePolicy
            pName={pName}
            FetchPolicies={FetchPolicies}
            fetchData={fetchData}
            isDelete={isDelete}
            setIsDelete={setIsDelete}
            setMessage={setMessage}
          />
        )}
        {isClone && (
          <Modal
            open={isClone}
            slots={{ backdrop: StyledBackdrop }}
            onClose={() => {
              setIsClone(false);
            }}
          >
            <ModalContent>
              <div className="title-dlt-common">
                <b>Clone Policy</b>
              </div>
              <div className="delete-main">
                <form>
                  <div style={{ paddingBottom: "3px" }}>
                    <label>
                      <b>Source Policy (*)</b>
                    </label>
                  </div>
                  <div
                    style={{
                      border: "1px solid #C4C4C4",
                      borderRadius: "4px",
                      padding: "5px",
                    }}
                  >
                    {pName}
                  </div>
                  <div style={{ paddingBottom: "3px", paddingTop: "16px" }}>
                    <label>
                      <b>Target Policy (*)</b>
                    </label>
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="enter the target policy name"
                      value={targetPolicy}
                      required
                      onChange={(e) => setTargetPolicy(e.target.value)}
                      className="input-new-user"
                      style={{ top: "25px" }}
                    />
                  </div>

                  <div className="button">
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
                      {cloneLoader ? (
                        <div className="loader-button">
                          <CircularProgress />
                        </div>
                      ) : (
                        <span>Delete</span>
                      )}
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
    </div>
  );
}
export default PolicyManagement;
