import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import { userActions } from "../../../../Config/ConfigService";
import { styled, css } from "@mui/system";
import { Modal as BaseModal } from "@mui/base/Modal";
import { CircularProgress } from "@mui/material";
import clsx from "clsx";
import SaveIcon from "@mui/icons-material/Save";
import "./Services.css";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Checkbox,
  Paper,
  Button,
} from "@mui/material";
import { ModalTitle } from "react-bootstrap";
import crossImage from "./../../../../assets/images/crossImage.png";
import { CheckBox } from "@mui/icons-material";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";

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
    width: 65%;
    color: ${theme.palette.mode === "dark" ? grey[50] : grey[900]};
    top: 10%;

    & .modal-title {
      margin: 0;
      line-height: 1.5rem;
      margin-bottom: 8px;
      border-bottom: 1px solid grey;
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

function Services({ isOpen, setServices, fetchData, Id, setMessage, setFlag }) {
  let updatedList = [
    {
      key: "service",
      value: "",
    },
    {
      key: "enabled",
      value: "",
    },
    {
      key: "user",
      value: "",
    },
  ];
  const [updatedServices, setUpdatedServices] = useState([]);
  const [loading, setLoading] = useState();
  const [service, setService] = useState();
  let apiResponse;
  let methodName;
  let parameterset = [];

  const filterUpdatedList = (list) => {
    return [
      list.filter(
        (item) =>
          !(item.key === "service" && item.value === "") &&
          !(item.key === "enabled" && item.value === "") &&
          !(item.key === "user" && item.value === "")
      ),
    ];
  };

  const FetchServices = async () => {
    setLoading(true);
    apiResponse = true;
    if (Id && Id !== undefined) {
      methodName = "getServices";
      parameterset = [
        {
          parameter: [
            {
              key: "loginid",
              value: Id,
            },
          ],
        },
      ];

      const res = await fetchData(methodName, parameterset, apiResponse);
      if (res) {
        setService(res?.data?.allserviceprovision);
        // console.log(res.data, "resdata");
        setLoading(false);
      }
    }
  };

  const UpdateServices = async () => {
    setLoading(true);
    apiResponse = false;
    methodName = "updateServiceProvision";
    parameterset = updatedServices.map((item, index) => ({
      parameter: item,
    }));
    console.log(parameterset, "paramset");

    const res = await fetchData(methodName, parameterset, apiResponse);

    if (res) {
      setMessage("Update Successful");
      setFlag(true);
    }
    await FetchServices();
  };

  const handleCheckBoxClick = (e, type, key) => {
    if (type !== undefined && type !== "user") {
      console.log("yeppyyy", type);
      e.preventDefault();
    } else if (type !== undefined && type === "user") {
      console.log("cmng here 111");

      setUpdatedServices((prev) => {
        let isUpdated = false;
        const newServices = prev.map((item) => {
          if (item[0].value === key.key) {
            isUpdated = true;
            return [
              item[0],
              {
                ...item[1],
                value: item[1].value === -1 || item[1].value === 0 ? 1 : -1,
              },
              item[2],
            ];
          }
          return item;
        });

        if (!isUpdated) {
          updatedList[0].value = key.key;
          updatedList[1].value = key.value === -1 || key.value === 0 ? 1 : -1;
          updatedList[2].value = Id;
          const filteredList = filterUpdatedList(updatedList);
          return [...newServices, ...filteredList];
        }

        return newServices;
      });
    }
  };

  useEffect(() => {
    FetchServices();
  }, []);

  return (
    <div style={{ position: "relative", width: "100%" }}>
      {isOpen && (
        <Modal
          open={isOpen}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setServices(false)}
        >
          <ModalContent>
            <div
             className="title-policy-details"
            >
              <span>
                <b>Service Provision</b>
              </span>
              <span style={{display:"flex",columnGap:"17px",alignItems:"center",paddingRight:"6px"}}>
              <Button className="btn-save"   onClick={() => UpdateServices()}>
                <SaveIcon style={{ fontSize: "15px" }} />
                <span>Save</span>
              </Button>
              <span>
              <i
                  className="fa fa-times"
                  style={{
                    fontSize: "19px",

                    cursor: "pointer",
                  }}
                  onClick={() => setApiKey(false)}
                ></i></span></span>
            </div>
            {isOpen && loading ? (
              <div style={{ display: "flex", justifyContent: "center" }}>
                <CircularProgress />
              </div>
            ) : (
              <TableContainer
                className="table-container-accounts"
                component={Paper}
              >
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow
                      style={{
                        background: "white",
                        borderBottom: "1px solid #C4C4C4",
                      }}
                    >
                      <TableCell
                        className="table-cell-header"
                        rowSpan={2}
                        colSpan={1}
                      >
                        <b>Accounts</b>
                        {/* <div className="accounts-cell">
                          <input type="checkbox" />
                          <label>
                            <b>Select All</b>
                          </label>
                        </div> */}
                      </TableCell>
                      <TableCell className="table-cell-header" colSpan={9}>
                        <b>Tools</b>
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    <TableRow>
                      <TableCell className="table-cell-tools">
                        <b></b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>EM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>PA</b>
                      </TableCell>

                      <TableCell className="table-cell-tools">
                        <b>PM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>VM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>CM</b>
                      </TableCell>
                      {/* <TableCell
                        className="table-cell-fields"
                        style={{ width: "7%" }}
                      >
                        <b>Auditing</b>
                      </TableCell> */}

                      <TableCell className="table-cell-tools">
                        <b>AM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>DM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>RAM</b>
                      </TableCell>
                      <TableCell className="table-cell-tools">
                        <b>RP</b>
                      </TableCell>
                    </TableRow>
                    {console.log(service, "service in return")}
                    {service?.length>0 && service?.map((item, index) => (
                      <TableRow
                        key={index}
                        style={{
                          backgroundColor: index === 0 ? "white" : "#F9F9F9",
                        }}
                      >
                        {item.field === "organization" && (
                          <TableCell className="table-cell-fields">
                            <div
                              style={{
                                display: "flex",
                                columnGap: "5px",
                                alignItems: "center",
                                paddingLeft: "8px",
                              }}
                            >
                              <CorporateFareIcon style={{ fontSize: "20px" }} />
                              <span
                                style={{ color: "#3791D4", fontSize: "17px" }}
                              >
                                <b>{item.name}</b>
                              </span>
                            </div>
                          </TableCell>
                        )}
                        {item.field === "user" && (
                          <TableCell className="table-cell-tools">
                            <div
                              style={{
                                display: "flex",
                                columnGap: "5px",
                                alignItems: "center",
                              }}
                            >
                              <AdminPanelSettingsIcon
                                style={{ fontSize: "22px" }}
                              />

                              <span
                                style={{ color: "#21BA45", fontSize: "17px" }}
                              >
                                <b>{item.name}</b>
                              </span>
                            </div>
                          </TableCell>
                        )}
                        {item.field === "account" && (
                          <TableCell className="table-cell-tools">
                            <div
                              style={{
                                display: "flex",
                                columnGap: "5px",
                                alignItems: "center",
                                paddingLeft: "16px",
                              }}
                            >
                              <AccountCircleIcon style={{ fontSize: "18px" }} />
                              <span>{item.name}</span>
                            </div>
                          </TableCell>
                        )}

                        {Array.from(
                          new Set(
                            Object.values(
                              item?.serviceprovisiondetails[0]
                            )?.map((detail) => JSON.stringify(detail))
                          )
                        ).map((uniqueKey, index) => (
                          <>
                            {JSON.parse(uniqueKey).key !== "auditing" && (
                              <TableCell
                                key={index}
                                className="table-cell-tools"
                              >
                                {JSON.parse(uniqueKey).value === -1 &&
                                item.field !== "user" ? (
                                  <img
                                    src={crossImage}
                                    style={{
                                      width: "20%",
                                      cursor: "not-allowed",
                                    }}
                                  />
                                ) : (
                                  <>
                                    {JSON.parse(uniqueKey).value === 0 &&
                                    item.field !== "user" ? (
                                      <input
                                        type="checkbox"
                                        onClick={(e) => e.preventDefault()}
                                        style={{
                                          cursor: "not-allowed",
                                        }}
                                      />
                                    ) : (
                                      <>
                                        {JSON.parse(uniqueKey).value === 1 &&
                                        item.field !== "user" ? (
                                          <input
                                            type="checkbox"
                                            defaultChecked
                                            onClick={(e) => e.preventDefault()}
                                            style={{
                                              cursor: "not-allowed",
                                            }}
                                          />
                                        ) : (
                                          <>
                                            {console.log(
                                              "cmng here",
                                              JSON.parse(uniqueKey).value
                                            )}
                                            {JSON.parse(uniqueKey).value ===
                                              1 && item.field == "user" ? (
                                              <input
                                                type="checkbox"
                                                defaultChecked
                                                onClick={(e) =>
                                                  handleCheckBoxClick(
                                                    e,
                                                    item.field,
                                                    JSON.parse(uniqueKey)
                                                  )
                                                }
                                                style={{
                                                  cursor: "pointer",
                                                }}
                                              />
                                            ) : (
                                              <input
                                                type="checkbox"
                                                onClick={(e) =>
                                                  handleCheckBoxClick(
                                                    e,
                                                    item.field,
                                                    JSON.parse(uniqueKey)
                                                  )
                                                }
                                                style={{
                                                  cursor: "pointer",
                                                }}
                                              />
                                            )}
                                          </>
                                        )}
                                      </>
                                    )}
                                  </>
                                )}
                              </TableCell>
                            )}
                          </>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default Services;
