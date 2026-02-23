import React, { useState } from "react";
import ModalTemplate from "../../../utils/Helper";
import config from "../../../../Config/config.json";
import ErrorIcon from "@mui/icons-material/Error";
import Button from "@mui/material/Button";

function DeleteUser(props) {
  const [password, setPassword] = useState("");
  const [showPassword, setshowPassword] = useState("");
  let apiResponse = true;
  let methodName = "";

  const deleteUser = async () => {
    let messages = [];
    apiResponse = false;
    methodName = "removeUser";
    if (props.Id?.length > 0) {
      const parametersets = [];
      for (let i = 0; i < props.Id.length; i++) {
        const parameterset = {
          parameter: [{ key: "id", value: props.Id[i] }],
        };

        parametersets.push(parameterset);
      }
      const res = await props.fetchData(methodName, parametersets, apiResponse);
      try {
       if(res){
                props.setIsDelete(false);
                props.setMessage([{ status: "success", message:"Successfully Deleted"}]);
                props.FetchUsers();
                props.setId("");
              }
      } catch (e) {
        console.log(e, "error");
      }
    }
  };

  const handleClose = () => {
    props.setIsDelete(false);
  };
  console.log(props.isopen, "props.isopen");
  return (
    //compound components
    <div>
      <ModalTemplate
        open={props.isDelete}
        handleClose={handleClose}
        style={{ width: "40%" }}
      >
        <ModalTemplate.Header setOpen={props.setIsDelete}>
          {config.deleteUser}
        </ModalTemplate.Header>
        <ModalTemplate.Body>
          {
            <div>
              <div style={{ fontSize: "16px" }}>
                <b>{config["Confirm Delete Action"]}</b>
              </div>
              <div style={{ paddingTop: "9px" }}>
                {props.Id?.length == 1
                  ? "You are about to delete this user,this action cannot be undone:"
                  : "You are about to delete these users,this action cannot be undone:"}
              </div>

              <div className="delete">
                {props.Id.length > 0 &&
                  props.Id.map((user) => (
                    <div className="delete-icon" key={user}>
                      <ErrorIcon
                        style={{
                          color: "red",
                          fontSize: "14px",
                          cursor: "pointer",
                        }}
                      />
                      <span>{user}</span>
                    </div>
                  ))}
              </div>
              <div style={{ paddingTop: "12px" }}>
                <div style={{ paddingBottom: "10px" }}>
                  {props.Id?.length === 1
                    ? "Please enter your password to delete the selected users"
                    : "Please enter your password to delete the selected users"}
                </div>
                <form style={{ width: "62%" }}>
                  <div style={{ paddingBottom: "3px" }}>
                    <label>Enter your password*</label>
                  </div>
                  <div className="password-div-userdelete">
                    <input
                      className="input-password"
                      style={{ paddingLeft: "2px" }}
                      type={showPassword ? "text" : "password"}
                      placeholder="enter your password"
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
            </div>
          }
        </ModalTemplate.Body>
        <div className="button">
          <Button
            sx={{
              border: "1px solid red",
              color: "black",
            }}
            onClick={() => props.setIsDelete(false)}
          >
           Cancel
          </Button>
          <Button
            onClick={() => {
              deleteUser();
            }}
            sx={{
              backgroundColor: "#DB2828",
              color: "white",
            }}
          >
            Delete
          </Button>
        </div>
      </ModalTemplate>
    </div>
  );
}
export default DeleteUser;
