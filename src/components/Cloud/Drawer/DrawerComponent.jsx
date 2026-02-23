import React, { useState } from "react";
import "./DrawerComponent.css";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";
import ArrowForwardIosSharpIcon from "@mui/icons-material/ArrowForwardIosSharp";
import MuiAccordion from "@mui/material/Accordion";
import MuiAccordionSummary from "@mui/material/AccordionSummary";
import MuiAccordionDetails from "@mui/material/AccordionDetails";
import gear from "../../../assets/images/gear.svg";

const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  // border: `1px solid ${theme.palette.divider}`,
  "background-color": "#222d32",
  "color":"white",
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&::before": {
    display: "none",
  },
}));

const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    {...props}
  />
))(({ theme }) => ({
  // backgroundColor:
  //   theme.palette.mode === 'dark'
  //     ? 'rgba(255, 255, 255, .05)'
  //     : 'rgba(0, 0, 0, .03)',
  flexDirection: "row-reverse",
  "& .MuiAccordionSummary-expandIconWrapper.Mui-expanded": {
    transform: "rotate(90deg)",
  },
  "& .MuiAccordionSummary-content": {
    marginLeft: theme.spacing(1),
  },
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: "1px solid rgba(0, 0, 0, .125)",
}));

function DrawerComponent() {
  const [expanded, setExpanded] = useState();

  const handleChange = (panel) => (event, newExpanded) => {
    console.log(panel, newExpanded, "expanded");
    setExpanded(newExpanded ? panel : false);
  };
  return (
  
           <Box sx={{ overflow: "auto" }}> 
            <Accordion
              expanded={expanded && "panel1"}
              onChange={handleChange("panel1")}
            >
              
          <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",columnGap:"10px",justifyContent:"center",alignItems:"center",width:"100%"}}>
             <Typography>Services</Typography>
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
      
              <AccordionDetails>
              <Accordion
              expanded={expanded && "panel2"}
              onChange={handleChange("panel2")}
            >
             <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Account Management</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
            </Accordion>
                <Accordion
                  expanded={expanded && "panel11"}
                  onChange={handleChange("panel11")}
                >
                  <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Users</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
                  <AccordionDetails>
                    <div>
                      <Typography>Admin Users</Typography>
                    </div>
                    <div>
                      {" "}
                      <Typography>Application Users</Typography>
                    </div>
                    <div>
                      {" "}
                      <Typography>Super Users</Typography>
                    </div>
                  </AccordionDetails>
                </Accordion>
              </AccordionDetails>
            </Accordion>
            <Accordion
              expanded={expanded && "panel2"}
              onChange={handleChange("panel2")}
            >
             <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Ancor Management</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
            </Accordion>
            <Accordion
              expanded={expanded && "panel3"}
              onChange={handleChange("panel3")}
            >
              <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Policy Management</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
            </Accordion>
            <Accordion
              expanded={expanded && "panel4"}
              onChange={handleChange("panel4")}
            >
              <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Profile Management</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
            </Accordion>
            <Accordion
              expanded={expanded && "panel5"}
              onChange={handleChange("panel5")}
            >
              <AccordionSummary
                aria-controls="panel1d-content"
                id="panel1d-header"
              >
                <div style={{display:"flex",justifyContent:"center",alignItems:"center",columnGap:"10px"}}>
                <Typography>Service Management</Typography>
               
                <ArrowForwardIosSharpIcon sx={{ fontSize: "0.9rem",color:"white" }} />
                </div>
              </AccordionSummary>
            </Accordion>
        </Box> 
      
    
  );
}
export default DrawerComponent;
