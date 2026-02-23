import React from "react";
import Modal from "@mui/material/Modal";
import Backdrop from "@mui/material/Backdrop";
import Fade from "@mui/material/Fade";
import Box from "@mui/material/Box";
import ErrorIcon from "@mui/icons-material/Error";
import config from "../../Config/config.json";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import "./Helper.css";

const ModalTemplate = (props) => {
   const style = {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        maxWidth: "90%",
        minWidth: "40%",
        overflowY: "auto",
        height: "fit-content",
        bgcolor: "background.paper",
        border: "1px solid #c9c9c9",
        borderRadius: "5px",
        boxShadow: 24,
        p: 2,
        outline: "none",
        ...props.style,
      };
      return(
        <Modal  aria-labelledby="transition-modal-title"
        aria-describedby="transition-modal-description"
        open={props.open}
        onClose={props.handleClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{
          backdrop: {
            timeout: 500,
          },
        }}
      >
        <Fade in={props.open}>
          <Box sx={style}>{props.children}</Box>
        </Fade>

        </Modal>
      )
};
ModalTemplate.Header = (props) => {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid #b9b9b9",
          marginBottom: "10px",
          alignItems: "baseline",
        }}
      >
        <div>
          <Typography
            id="modal-modal-title"
            variant="h6"
            component="h1"
            className="modal-title"
          >
            {props.children}
          </Typography>
        </div>
        {/* <div
          onClick={() => {
            if (props.setOpen) {
              props.setOpen(false);
            }
          }}
          style={{ cursor: "pointer", height: "fit-content" }}
        >
          <CloseIcon />
        </div> */}
      </div>
    );
  };
  ModalTemplate.Body = ({ children }) => {
    return <div className="modal-body">{children}</div>;
  };
  export default ModalTemplate;

