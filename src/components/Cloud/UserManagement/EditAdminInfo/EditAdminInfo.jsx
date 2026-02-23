import React, { useEffect, useState } from "react";
import { Button } from "@mui/material";
import config from "../../../../Config/config.json";
import Switch from "@mui/material/Switch";
import "./EditAdminInfo.css";
import CircularProgress from "@mui/material/CircularProgress";
import ModalTemplate from "../../../utils/Helper";

function EditAdminInfo(props) {
  const [emailId, setEmailId] = useState(props.email);
  const [name, setName] = useState(props.Name);
  const [newEmail, setNewEmail] = useState(props.emailId);
  const [role, setRole] = useState(props.Role);
  const [loading, setLoading] = useState(false);
  let apiResponse;
  let methodName;
  let parameterset = [];
  let apiResult;

  const EditUser = async () => {
    let success = true;
    apiResponse = true;
    if (
      emailId !== undefined &&
      newEmail !== undefined &&
      name !== undefined &&
      props.organization !== undefined &&
      role !== undefined &&
      props.maxSubscriptions !== undefined
    ) {
      methodName = "updateUser";
      parameterset = [
        {
          parameter: [
            {
              key: "id",
              value: emailId,
            },
            {
              key: "newid",
              value: newEmail,
            },
            {
              key: "name",
              value: name,
            },
            {
              key: "organization",
              value: props.organization,
            },
            {
              key: "email",
              value: emailId,
            },
            {
              key: "role",
              value: role,
            },
            {
              key: "enddate",
              value: props.endDate,
            },
            {
              key: "maxsubscriptions",
              value: props.maxSubscriptions,
            },
          ],
        },
      ];
    }
    const result = await props.fetchData(methodName, parameterset, apiResponse);
    try {
      if (result) {
        if (apiResult?.length > 0) {
          apiResult.forEach((item) => {
            if (item.status === "success") {
              success = true;
            } else if (item.reason === "fail") {
              success = false;
            }
          });
        }
        const updateUser = result?.data?.response?.results?.result;
        if (Array.isArray(updateUser)) {
          updateUser.forEach((item) => {
            if (item.status === "success" && success) {
              props.setEditAdmin(false);
              props.setMessage([
                { status: "success", message: "User Updated Successfully" },
              ]);
              props.FetchUsers();
              setEmailId("");
              setNewEmail("");
              setName("");
              props.setOrganization("");
              props.setMaxSubscriptions("");
              setRole("");
            } else if (item.status === "success" && !success) {
              props.setMessage(apiResult);
            } else if (item.status === "fail") {
              props.setMessage([{ status: "fail", message: item.reason }]);
            }
          });
        }
      }
    } catch (e) {
      console.log(e, "error");
    }
  };

  const getApiKeyStatus = async () => {
    setLoading(true);
    apiResponse = true;
    methodName = "getApiKeyStatus";
    parameterset = [
      {
        parameter: [
          {
            key: "loginid",
            value: props.email,
          },
        ],
      },
    ];
    const res = await props.fetchData(methodName, parameterset, apiResponse);
    if (res) {
      if (
        res?.data?.response?.results?.result[0]?.reason?.includes("enabled")
      ) {
        props.setChecked(true);
      } else {
        props.setChecked(false);
      }
      setLoading(false);
    }
  };

  const handleUpdateApi = () => {
    apiResult = handleChange();
  };

  useEffect(() => {
    getApiKeyStatus();
  }, []);
  const handleClose = () => {
    props.setEditAdmin(false);
  };
  return (
    <ModalTemplate
      open={props.editAdmin}
      handleClose={handleClose}
      style={{ minWidth: "50%" }}
    >
      <ModalTemplate.Header setOpen={props.setEditAdmin}>
        {config.editUser}
      </ModalTemplate.Header>
      <ModalTemplate.Body>
        <form>
          <label className="label">
            <b>Email ID</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="email"
            value={newEmail}
            onChange={(e) => setNewEmail(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>Name</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>Role</b>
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
            {config[props.Role]}
          </div>
          <br />
          <label className="label">
            <b>Organization</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="text"
            value={props.organization}
            onChange={(e) => props.setOrganization(e.target.value)}
          />
          <br />
          <br />
          {(props.selectedItem === "adminusers" || props.selectedItem === "ancorusers") && (
            <>
              <div style={{width:"98%"}}>
                <span>
                  <b>{config["API Key"] + " Status"}</b>
                </span>
                {loading ? (
                  <div>
                    <CircularProgress />
                  </div>
                ) : (
                  <Switch
                    checked={props.checked}
                    onChange={handleUpdateApi}
                    inputProps={{ "aria-label": "controlled" }}
                  />
                )}
              </div>
              <br />
            </>
          )}

          <label className="label">
            <b>Max Subscriptions</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="number"
            value={props.maxSubscriptions}
            onChange={(e) => props.setMaxSubscriptions(e.target.value)}
          />
          <br />
          <br />
          <label className="label">
            <b>End Date</b>
          </label>
          <br />
          <input
            className="input-new-user"
            type="date"
            value={props.endDate}
            onChange={(e) => props.setEndDate(e.target.value)}
          />
          <br />
          <br />
        </form>

        <div className="button">
          <Button
            style={{
              border: "1px solid #23BB2D",
              color: "black",
            }}
            onClick={() => setEditAdmin(false)}
          >
            Cancel
          </Button>
          <Button
            onClick={() => EditUser()}
            style={{
              backgroundColor: "#23BB2D",
              color: "white",
            }}
          >
            Update
          </Button>
        </div>
      </ModalTemplate.Body>
    </ModalTemplate>
  );
}
export default EditAdminInfo;
