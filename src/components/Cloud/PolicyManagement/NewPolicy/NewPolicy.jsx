import React, { useEffect, useState } from "react";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button, InputLabel } from "@mui/material";
import PropTypes from "prop-types";
import clsx from "clsx";
import { Select, MenuItem } from "@mui/material";
import "./NewPolicy.css";
import { FormControl, ModalTitle } from "react-bootstrap";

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
    width: 52%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 5%;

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

function NewPolicy({
  addNew,
  setAddNew,
  fetchData,
  setMessage,
  setFlag,
  FetchPolicies,
}) {
  let data = {
    operationName: "",
    RightsData: [
      {
        rightsName: "",
        rightsValue: "",
      },
    ],
  };
  const [policyName, setPolicyName] = useState("");
  const [policyDesc, setPolicyDesc] = useState("");
  const [operationName, setOperationName] = useState("");
  const [sCapContent, setsCapContent] = useState("");
  const [rightsName, setRightsName] = useState("");
  const [rightsValue, setRightsValue] = useState();
  const [policytype, setpolicytype] = useState("");
  const [policyCategory, setPolicyCategory] = useState("");
  const [policySubCategory, setPolicySubCategory] = useState("");
  const [scapOpName, setscapOpName] = useState("SCAP operator name");
  const [redBorder, setRedBorder] = useState(false);
  const [count, setCount] = useState(1);
  const [operation, setOperation] = useState(1);

  const [operationState, setOperationState] = useState([data]);
  const [rightsData, setRightsData] = useState([]);
  const [trigger, setTrigger] = useState(false);
  let apiResponse;
  let methodName;
  let parameterset = [];
  let scapContent = [
    "CVE",
    "CPE",
    "CCE",
    "OVAL",
    "XCCDF",
    "OVALITEM",
    "CWE",
    "OCIL",
    "CRE",
  ];
  let opName = ["Complete", "Update", "Search", "Download", "Export"];
  let policyType = ["template", "custom"];
  const [filteredArray, setFilteredArray] = useState(opName);
  // const[rightsData,setRightsData]=useState([])

  const AddPolicy = async () => {
    apiResponse = false;
    methodName = "addCompletePolicy";

    parameterset = [
      {
        parameter: [
          {
            key: "policyname",
            value: policyName,
          },
          {
            key: "policydesc",
            value: policyDesc,
          },
          {
            key: "scapoperationname",
            value: scapOpName,
          },
          {
            key: "allowedoperation",
            value: operationName,
          },
          {
            key: "scapcontent",
            value: sCapContent,
          },
          {
            key: "rightsname",
            value: rightsName,
          },
          {
            key: "rightsvalue",
            values: rightsValue,
          },
        ],
      },
    ];
    const res = await fetchData(methodName, parameterset, apiResponse);
    // setLoading(true);
    if (res) {
      setMessage("Policy Created Successfully");
      setFlag(true);
    }
  };

  const handleSelectChange = (selectedName, selectIndex) => {
    setOperationState((prevState) => {
      const updatedState = prevState.map((item, index) => {
        return {
          operationName:
            index === selectIndex ? selectedName : item.operationName,
          RightsData: item.RightsData,
        };
      });
      return updatedState;
    });
  };

  const handleRightsNameChange = (value, index) => {
    if (operationState) {
      operationState.forEach((item, stateIndex) => {
        if (stateIndex === index) {
          item.RightsData.rightsName = value;
        }
      });
    }
  };

  const handleRightsValueChange = (value, index) => {
    if (operationState) {
      operationState.forEach((item, stateIndex) => {
        if (stateIndex === index) {
          item.RightsData.rightsValue = value;
        }
      });
    }
  };
  const handleDeleteRights = (selectIndex, rightIndex) => {
    const updatedOperationState = [...operationState];
    const updatedOperation = { ...updatedOperationState[selectIndex] };
    updatedOperation.RightsData = updatedOperation.RightsData.filter(
      (_, index) => index !== rightIndex
    );
    updatedOperationState[selectIndex] = updatedOperation;
    setOperationState(updatedOperationState);
  };
  const handleDeleteOperation = (selectIndex) => {
    const updatedOperationState = operationState.filter(
      (operation, index) => index !== selectIndex
    );
    setOperationState(updatedOperationState);
  };

  const handleAddOperation = (selectIndex) => {
    const updatedOperationState = [...operationState];

    const updatedOperation = { ...updatedOperationState[selectIndex] };
    updatedOperation.RightsData = [
      ...updatedOperation.RightsData,
      { rightsName: "", rightsValue: "" },
    ];
    updatedOperationState[selectIndex] = updatedOperation;

    setOperationState(updatedOperationState);
  };
  const handleOperation = () => {
    setOperationState((prev) => [...prev, data]);
  };

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {addNew && (
        <Modal
          open={addNew}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setAddNew(false)}
        >
          <ModalContent>
            <ModalTitle
              style={{
                borderBottom: "1px solid #C4C4C4",
                width: "97%",
                padding: "7px",
                paddingLeft: "15px",
              }}
            >
              <b>Add Policy</b>
            </ModalTitle>
            <div style={{ width: "100%" }}>
              <div className="inner-div-form">
                <form style={{ width: "100%" }}>
                  <label>Policy Name (*)</label>
                  <br />
                  <input
                    className="input-new-user"
                    type="text"
                    placeholder="enter policy name"
                    value={policyName}
                    required
                    onChange={(e) => setPolicyName(e.target.value)}
                  />
                  <br />
                  <br />
                  <label>Policy Description (*)</label>
                  <br />
                  <input
                    className="input-new-user"
                    type="text"
                    placeholder="enter the policy description"
                    value={policyDesc}
                    required
                    onChange={(e) => setPolicyDesc(e.target.value)}
                  />
                  <br />
                  <br />
                  <label>SCAP Content (*)</label>
                  <br />
                  <Select
                    className="select-menu-new-profile"
                    size="small"
                    style={{ width: "99.5%" }}
                  >
                    {scapContent?.map((content, index) => (
                      <MenuItem
                        key={content}
                        value={content}
                        onClick={() => setsCapContent(content)}
                      >
                        {content}
                      </MenuItem>
                    ))}
                  </Select>

                  <div className="div-operation-name">
                    <div
                      style={{
                        width: "99%",
                      }}
                    >
                      <span
                        className="addnew"
                        style={{ justifyContent: "flex-end" }}
                        onClick={() => {
                          setOperation(operation + 1), handleOperation();
                        }}
                      >
                        <i
                          class="fa fa-plus"
                          style={{ fontSize: "12px", cursor: "pointer" }}
                          title="Add Subscription Key"
                        ></i>
                        <span style={{ paddingtop: "2px" }}>Add Operation</span>
                      </span>
                    </div>
                    <br />
                    {operationState.map((item, selectIndex) => (
                      <div className="main-container-add-operation">
                        <div className="container-add-operation">
                          <div
                            className="operation-add-policy"
                            key={selectIndex}
                          >
                            <label style={{ paddingLeft: "42px" }}>
                              Operation Name (*)
                            </label>
                            <label>Rights Name (*)</label>
                            <label>Rights Value (*)</label>
                          </div>
                          <div className="input-add-policy">
                            <div style={{ width: "27%", marginBottom: "10px" }}>
                              <Select
                                key={selectIndex}
                                className="select-menu-new-profile"
                                size="small"
                                value={
                                  operationState[selectIndex].operationName
                                }
                                style={{ width: "100%", zIndex: 1000000 }}
                                onChange={(e) =>
                                  handleSelectChange(
                                    e.target.value,
                                    selectIndex
                                  )
                                }
                              >
                                {opName?.length > 0 &&
                                  opName.map((name, index) => (
                                    <MenuItem
                                      key={name}
                                      value={name}
                                      disabled={operationState.some(
                                        (item) => item.operationName === name
                                      )}
                                      style={{
                                        cursor: operationState.some(
                                          (item) => item.operationName === name
                                        )
                                          ? "not-allowed"
                                          : "pointer",
                                      }}
                                    >
                                      {name}
                                    </MenuItem>
                                  ))}
                              </Select>
                            </div>
                            <div className="addFields" key={selectIndex}>
                              {operationState[selectIndex].RightsData.map(
                                (rightDt, index) => (
                                  <div
                                    key={index}
                                    style={{
                                      display: "flex",
                                      columnGap: "18px",
                                      width: "100%",
                                      marginBottom: "10px",
                                    }}
                                  >
                                    <input
                                      className="input-new-user"
                                      type="text"
                                      value={rightDt.rightsName}
                                      required
                                      onChange={(e) =>
                                        handleRightsNameChange(
                                          e.target.value,
                                          selectIndex
                                        )
                                      }
                                    />
                                    <input
                                      className="input-new-user"
                                      type="text"
                                      value={rightDt.rightsValue}
                                      required
                                      onChange={(e) =>
                                        handleRightsValueChange(
                                          e.target.value,
                                          selectIndex
                                        )
                                      }
                                    />
                                    <div
                                      className="div-icons-policy"
                                      style={{
                                        width: "100%",
                                      }}
                                    >
                                      <span>
                                        <i
                                          className="fa fa-trash"
                                          style={{
                                            fontSize: "16px",
                                            cursor: "pointer",
                                            color: "red",
                                          }}
                                          title="delete Operation"
                                          onClick={() =>
                                            handleDeleteRights(
                                              selectIndex,
                                              index
                                            )
                                          }
                                        ></i>
                                      </span>
                                      {index ===
                                        operationState[selectIndex].RightsData
                                          .length -
                                          1 && (
                                        <span>
                                          <i
                                            className="fa fa-plus"
                                            style={{
                                              fontSize: "16px",
                                              cursor: "pointer",
                                            }}
                                            title="add Operation"
                                            onClick={() => {
                                              handleAddOperation(selectIndex);
                                            }}
                                          ></i>
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                )
                              )}
                            </div>
                          </div>
                        </div>
                        <div>
                          <i
                            className="fa fa-trash"
                            style={{
                              fontSize: "20px",
                              cursor: "pointer",
                              color: "red",
                              paddingBottom: "13px",
                            }}
                            title="delete Operation"
                            onClick={() => handleDeleteOperation(selectIndex)}
                          ></i>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="div-policy-type">
                    <label>Policy Type(Optional)</label>
                    <br />
                    <Select
                      className="select-menu-new-profile"
                      size="small"
                      style={{ width: "99%" }}
                      // disabled={!isValid}
                      // onClick={() => handleDisabledselect()}
                    >
                      {policyType?.map((type, index) => (
                        <MenuItem
                          key={type}
                          value={type}
                          onClick={() => setpolicytype(type)}
                        >
                          {type}
                        </MenuItem>
                      ))}
                    </Select>

                    <br />
                    <br />
                    <label>Policy Category (*)</label>
                    <br />
                    <input
                      className="input-new-user"
                      type="text"
                      placeholder="enter the category"
                      value={policyCategory}
                      required
                      onChange={(e) => setPolicyCategory(e.target.value)}
                    />
                    <br />
                    <br />
                    <label>Policy SubCategory (*)</label>
                    <br />
                    <input
                      className="input-new-user"
                      type="text"
                      placeholder="enter the subcategory"
                      value={policySubCategory}
                      required
                      onChange={(e) => setPolicySubCategory(e.target.value)}
                    />
                  </div>
                </form>
              </div>
              <div
                style={{
                  display: "flex",
                  columnGap: "18px",
                  justifyContent: "flex-end",
                  paddingTop: "20px",
                  paddingRight: "10px",
                  paddingBottom: "10px",
                }}
              >
                <Button
                  style={{
                    backgroundColor: "white",
                    color: "black",
                    textTransform: "none",
                    padding: "3px",
                    border: "1px solid #23BB2D",
                    borderRadius: "4px",
                  }}
                  onClick={() => setAddNew(false)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={AddPolicy}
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
            </div>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default NewPolicy;
