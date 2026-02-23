import React, { useEffect, useState } from "react";
import { styled, css } from "@mui/system";
import "./PolicyDetails.css";
import { Modal as BaseModal } from "@mui/base/Modal";
import { Button, InputLabel } from "@mui/material";
import PropTypes from "prop-types";
import clsx from "clsx";
import { CircularProgress } from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import Typography from "@mui/material/Typography";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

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
      padding: 233px 490px 177px 177px;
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
function PolicyDetails({
  pName,
  policy_details,
  setPolicy_details,
  fetchData,
  policyDesc,
}) {
  let methodName;
  let parameterset = [];
  let apiResponse;
  const [policyData, setPolicyData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [count, setCount] = useState(0);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  const FetchDetails = async () => {
    apiResponse = true;
    methodName = "getPolicyDetails";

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
    setLoading(true);
    const res = await fetchData(methodName, parameterset, apiResponse);
    // setLoading(true);
    if (res) {
      setPolicyData(res.data.policyDetails);
      setLoading(false);
      if(res.data.policyDetails.length===1){
setExpanded(0);
      }
    } else {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (policy_details) {
      FetchDetails();
    }
  }, []);
  return (
    <div style={{ position: "relative", width: "100%" }}>
      {policy_details && (
        <Modal
          open={policy_details}
          slots={{ backdrop: StyledBackdrop }}
          onClose={() => setPolicy_details(false)}
        >
          <ModalContent>
            <div
              style={{
                width: "98%",
                borderBottom: "1px solid #C4C4C4",
                position: "absolute",
                top: "24px",
                left: "0px",
                paddingLeft: "10px",
              }}
            >
              {" "}
              <span>
                <b>Policy Details</b>
              </span>
            </div>

            <div className="main-container-policy-details">
              {loading ? (
                <div
                  style={{ position: "absolute", left: "300px", top: "60px" }}
                >
                  <CircularProgress />
                </div>
              ) : (
                <div className="inner-policy-details">
                  <Accordion className="accordion-main">
                    <AccordionSummary
                      aria-controls="panel1-content"
                      id="panel1-header"
                      className="accordion-summary-pDetails"
                    >
                      <Typography>
                        <div
                          style={{
                            padding: "5px",
                            position: "absolute",
                            top: "10px",
                          }}
                        >
                          {pName}
                        </div>
                        <div
                          style={{
                            padding: "5px",
                            position: "absolute",
                            top: "40px",
                            fontSize: "15px",
                          }}
                        >
                          {policyDesc}
                        </div>

                        <div
                          style={{
                            padding: "5px",
                            position: "absolute",
                            top: "80px",
                            paddingBottom: "50px",
                          }}
                        >
                          {policyData.length > 1 ? "Operations:" : "Operation:"}
                        </div>
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails></AccordionDetails>
                  </Accordion>

                  {policyData?.map((data, index) => (
                    <Accordion
                      expanded={expanded === index}
                      key={index}
                      onChange={handleChange(index)}
                      className={`accordion-div ${
                        expanded === index ? "accordion-expanded" : ""
                      }`}
                    >
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls={`panel${index + 1}-content`}
                        id={`panel${index + 1}-header`}
                      >
                        {data.name}
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography>
                          {data.id && (
                            <div key={index} style={{ paddingBottom: "5px" }}>
                              Id: {data.id}
                            </div>
                          )}

                          <div style={{ paddingBottom: "5px" }}>
                            Name: {data.name}
                          </div>
                          <div style={{ paddingBottom: "5px" }}>
                            Operation: {data.operation}
                          </div>
                          <div key={index}>
                            SCAP Element: {data.scap_element}
                          </div>
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </div>
              )}
              {!loading && (
                <div className="button-policy-details">
                  <Button
                    //   onClick={() => PasswordUpdate()}
                    style={{
                      backgroundColor: "white",
                      color: "black",
                      textTransform: "none",
                      border: "1px solid black",
                      padding: "3px",
                      borderRadius: "4px",
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              )}
            </div>
          </ModalContent>
        </Modal>
      )}
    </div>
  );
}
export default PolicyDetails;
