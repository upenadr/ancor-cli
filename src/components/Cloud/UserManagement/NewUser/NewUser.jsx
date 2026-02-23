import React, { useState, useContext } from "react";
import "./NewUser.css";
import { userActions, getSession } from "../../../../Config/ConfigService";
import { Button } from "@mui/material";
import Switch from "@mui/material/Switch";
import CircularProgress from "@mui/material/CircularProgress";
import UserTypeContext from "../../../../context/UserTypeContext";
import config from "../../../../Config/config.json";
import ModalTemplate from "../../../utils/Helper";

function NewUser(props) {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const { userType } = useContext(UserTypeContext);
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [role, setRole] = useState(config[props.selectedItem]);
  const [maxSubscriptions, setMaxSubscriptions] = useState("");
  const [endDate, setEndDate] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loader, setLoader] = useState(false);
  let methodName = "";
  let apiResponse = false;
  let parameterset = [];

  const AddUser = async () => {
    let messages = [];
    apiResponse = false;
    setLoader(true);
    let user_role;
    if (password === confirmPassword) {
      if (
        loginId !== undefined &&
        name !== undefined &&
        password !== undefined &&
        organization !== undefined &&
        role !== undefined &&
        maxSubscriptions !== undefined
      ) {
        if (role === "Admin" || role === "Super User") {
          if (role === "Super User") {
            user_role = "SUPERUSER";
          } else {
            user_role = "ADMIN";
          }
          (methodName = "addUser"),
            (parameterset = [
              {
                parameter: [
                  {
                    key: "id",
                    value: loginId,
                  },
                  {
                    key: "password",
                    value: password,
                  },
                  {
                    key: "name",
                    value: name,
                  },
                  {
                    key: "organization",
                    value: organization,
                  },
                  {
                    key: "email",
                    value: loginId,
                  },
                  {
                    key: "role",
                    value: user_role,
                  },
                  {
                    key: "maxsubscriptions",
                    value: maxSubscriptions,
                  },
                  {
                    key: "enddate",
                    value: endDate,
                  },
                ],
              },
            ]);
        } else if (role === "Application") {
          user_role = "APPLICATION_USER";
          (methodName = "addUser"),
            (parameterset = [
              {
                parameter: [
                  {
                    key: "id",
                    value: loginId,
                  },
                  {
                    key: "password",
                    value: password,
                  },
                  {
                    key: "name",
                    value: name,
                  },
                  {
                    key: "organization",
                    value: organization,
                  },
                  {
                    key: "email",
                    value: loginId,
                  },
                  {
                    key: "role",
                    value: user_role,
                  },
                  {
                    key: "maxsubscriptions",
                    value: maxSubscriptions,
                  },
                ],
              },
            ]);
        } else if (role === "InHouse Server") {
          (methodName = "addServerAccount"),
            (parameterset = [
              {
                parameter: [
                  {
                    key: "loginid",
                    value: loginId,
                  },
                  {
                    key: "password",
                    value: password,
                  },
                  {
                    key: "name",
                    value: name,
                  },
                  {
                    key: "organization",
                    value: organization,
                  },
                  {
                    key: "emailid",
                    value: loginId,
                  },

                  {
                    key: "subscriptions",
                    value: maxSubscriptions,
                  },
                  {
                    key: "enddate",
                    value: endDate,
                  },
                ],
              },
            ]);
        }
        const result = await props.fetchData(
          methodName,
          parameterset,
          apiResponse
        );
        if (result) {
          props.setNewUser(false);
          props.setMessage([{ status: "success", message: "User added successfully" }]);
          props.FetchUsers();
        }
        setLoader(false);
      }
    }
  };

  const handleClose = () => {
    props.setNewUser(false);
  };
  return (
    <ModalTemplate
      open={props.newUser}
      handleClose={handleClose}
      style={{ minWidth: "50%" }}
    >
      <ModalTemplate.Header setOpen={props.setNewUser}>
        {config.addUser}
      </ModalTemplate.Header>
      <ModalTemplate.Body>
        <form>
          <label className="label">
            <b>Name*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="text"
            placeholder="Name"
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>Email ID*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="email"
            placeholder="abc@secpod.com"
            value={loginId}
            required
            onChange={(e) => setLoginId(e.target.value)}
          />
          <br />
          <br />

          <label className="label">
            <b>Password*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="password"
            placeholder="Password"
            value={password}
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>Confirm Password*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            required
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>Role*</b>
          </label>
          <br />
          <div
            style={{
              border: "1px solid #C4C4C4",
              padding: "7px",
              width: "97.5%",
              borderRadius: "5px",
            }}
          >
            {role}
          </div>
          <br />

          <label className="label">
            <b>Organization*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="text"
            value={organization}
            required
            onChange={(e) => setOrganization(e.target.value)}
          />
          <br />
          <br />
          {(props.selectedItem === "adminusers" ||
            props.selectedItem === "ancorusers") &&
            userType === "cloud" && (
              <>
                <div className="switch-div">
                  <span>
                    <b>API Key Status</b>
                  </span>
                  <Switch
                    checked={false}
                    inputProps={{ "aria-label": "controlled" }}
                  />
                </div>
                <br />
              </>
            )}

          <label className="label">
            <b>Max Subscriptions*</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="number"
            value={maxSubscriptions}
            required
            onChange={(e) => setMaxSubscriptions(e.target.value)}
          />
          <br />
          <br />
          {(role === "Admin" ||
            role === "InHouse Server" ||
            role === "Super User") && (
            <>
              <label className="label">
                <b>End Date*</b>
              </label>
              <br />
              <input
                className="input-new-user"
                type="date"
                value={endDate}
                placeholder="yyyy-mm-dd"
                required
                onChange={(e) => setEndDate(e.target.value)}
              />
            </>
          )}
        </form>
        <div className="button">
          <Button
            sx={{
              border: "1px solid #23BB2D",
              color: "black",
            }}
            onClick={() => props.setNewUser(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={AddUser}
            sx={{
              backgroundColor: "#23BB2D",
              color: "white",
            }}
          >
            Create
          </Button>
        </div>
      </ModalTemplate.Body>
    </ModalTemplate>
  );
}
export default NewUser;
