import React, { useState, useEffect, useMemo, useContext } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import { userActions, userLogin, userLogout } from "../../Config/ConfigService";
import Users from "../Cloud/UserManagement/Users/Users";
import CircularProgress from "@mui/material/CircularProgress";
import AncorManagement from "../Cloud/AncorManagement/AncorManagement";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import ServiceManagement from "../Cloud/ServiceManagement/ServiceManagement";
import PolicyManagement from "../Cloud/PolicyManagement/PolicyManagement";
import ProfileManagement from "../Cloud/ProfileManagement/ProfileManagement";
import { useParams } from "react-router-dom";
import UserTypeContext from "../../context/UserTypeContext";
import AncorManagementInHouse from "../InHouse/AncorManagement/AncorManagementInHouse";
import ServiceManagementInHouse from "../InHouse/ServiceManagement/ServiceManagementInHouse";
import ValidatePasswordContext from "../../context/ValidatePasswordContext";
import "../../index.css";

function DataComponent() {
  let params = useParams();
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [stArray, setstArray] = useState([]);
  const [rowsCopy, setRowsCopy] = useState([]);
  const [adminUsers, setAdminUsers] = useState([]);
  const [applicationUsers, setApplicationUsers] = useState([]);
  const [ancorUser, setAncorUser] = useState([]);
  const [flag, setFlag] = useState(false);
  const [otherUsers, setOtherUsers] = useState([]);
  let count = 0;
  const {
    userType,
    selectedService,
    setSelectedService,
    selectedItem,
    setSelectedItem,
    tokenSet,
    sessionId,
    setAllIds,
  } = useContext(UserTypeContext);
  const [message, setMessage] = useState([]);
  const [openMessage, setOpenMessage] = useState([]);
  const [trigger, setTrigger] = useState(count);
  const [trueFlag, setTrueFlag] = useState(false);
  let statusArray = [];
  let newRowAdmin = [];
  let newRowApplicationUser = [];
  let ancor = [];
  let others = [];

  const allUsers = (resdata, resp) => {
    setColumns(resdata);
    setRows(resp.data.allUsers);
    setColumns(resdata);
    setRowsCopy(resp.data.allUsers);

    resp.data.allUsers.forEach((row) => {
      if (row.role === "ADMIN") {
        newRowAdmin.push(row);
      } else if (row.role === "APPLICATION_USER") {
        newRowApplicationUser.push(row);
      } else if (row.role === "ANCOR") {
        ancor.push(row);
      } else if (
        row.role !== "ADMIN" ||
        row.role !== "APPLICATION_USER" ||
        row.role !== "ANCOR"
      ) {
        others.push(row);
      }
    });
    setAdminUsers(newRowAdmin);
    setApplicationUsers(newRowApplicationUser);
    setAncorUser(ancor);
    setOtherUsers(others);
    setTrigger((count) => count + 1);
    setTrueFlag(true);
  };

  const FetchUsers = async () => {
    console.log("comiung hereee")
    let apiResponse = true;
    let methodName = "listAllUsers";
    let parameterset = [];
    let ids = [];
    const resp = await fetchData(methodName, parameterset, apiResponse);
    console.log(resp,"response in fetch users fun")
    if (resp && resp.status !== "fail") {
      const resdata = Object.keys(resp?.data?.allUsers[0]);
      if (params.id === "usermanagement" || selectedItem?.length > 0) {
       allUsers(resdata, resp);
      } else if(params.id==="profilemanagement") {
        resp?.data?.allUsers?.forEach((item) => {
          ids.push(item.login_id);
        });
        setAllIds(ids);
      }
    }
  };

  const fetchData = async (methodName, parameterset, apiResponse) => {
    let resp;
    let result;
    const request = {
      request: {
        method: methodName,
        parameters: {
          parameterset: parameterset,
        },
      },
    };
    console.log(sessionId,"sessionid in fetch data fun")
    if (sessionId && sessionId!=="") {
      result = await userActions(request, sessionId);
      if (result) {
        const resultData = result?.data?.response?.results?.result;
        if (Array.isArray(resultData)) {
          resultData.forEach((item) => {
            if (item.status === "success") {
              resp = true;
            } else if (item.status === "fail") {
              resp = false;
              setMessage([{"status":"fail","message":item.reason}]);
            }
          });
        }
      }
      if (apiResponse) {
        return result;
      } else {
        return resp;
      }
    }
  };

  const FilterUsers = async () => {
    if (rows?.length > 0 && selectedItem) {
      if (selectedItem === "adminusers" && adminUsers?.length > 0) {
        setRows(adminUsers);
        // console.log(adminUsers,"ad,minusers")
      } else if (selectedItem === "applicationusers") {
        setRows(applicationUsers);
      } else if (selectedItem === "ancorusers") {
        setRows(ancorUser);
      } else if (selectedItem === "otherusers") {
        setRows(otherUsers);
      }
    }
  };
  const handleNotificationOpen = (messages) => {
    console.log("inside notification open fun");
    setOpenMessage(messages.map((msg) => ({ ...msg, open: true })));
  };

  const handleNotificationClose = (event, reason, index) => {
    if (reason === "clickaway") {
      return;
    }
    setOpenMessage((prevState) =>
      prevState.map((msg, i) => (i === index ? { ...msg, open: false } : msg))
    );
  };
  const validatePassword = async (password) => {
    const formData = new FormData();
    formData.append("userid", "admin@secpod.com");
    formData.append("passwd", password);
    const login = await userLogin("/AncorWebService/userlogin", formData);
    if (login?.data?.sessionid && login?.data?.status === "ok") {
      const logout = await userLogout(
        "/AncorWebService/logout",
        login?.data?.sessionid
      );
      if (logout?.status && logout?.status === 200) {
        return true;
      } else {
        setMessage([{ status: "fail", message: logout.response.data }]);
        return false;
      }
    } else if (
      login.response.status !== undefined &&
      login.response.status == 403
    ) {
      setMessage([{ status: "fail", message: "Invalid Password" }]);
      return false;
    }
  };

  useEffect(() => {
console.log(sessionId,"sessionid in useeffect")
    if (sessionId!=="") {
      const fetchData = async () => {
        await FetchUsers();
      };
      fetchData();
    }
  }, [params.id,sessionId]);

  // useEffect(() => {
  //   if (trueFlag) {
  //     setIsLoading(false);
  //   }
  // }, [rows]);

  useEffect(() => {
    FilterUsers();
  }, [selectedItem, trigger]);

  useEffect(() => {
    if (message.length > 0) {
      handleNotificationOpen(message);
    }
  }, [message]);

  useEffect(() => {
    if (params.id === "usermanagement" && !selectedItem) {
      setSelectedItem("adminusers");
    } else if (params.id === "servicemanagement") {
      setSelectedService("servicemanagement");
    } else if (params.id === "ancormanagement") {
      setSelectedService("ancormanagement");
    } else if (params.id === "policymanagement") {
      setSelectedService("policymanagement");
    } else if (params.id === "profilemanagement") {
      setSelectedService("profilemanagement");
    }
  }, [params.id]);

  return (
    <ValidatePasswordContext.Provider
      value={{
        validatePassword: validatePassword,
      }}
    >
      <div style={{ width: "100%", position: "absolute" }}>
        <Header />
        <Sidebar />
            {rows?.length > 0 &&
              columns?.length > 0 &&
              selectedItem &&
              !selectedService && (
                <Users
                  token={tokenSet}
                  rows={rows}
                  columns={columns}
                  stArray={stArray}
                  FetchUsers={FetchUsers}
                  selectedItem={selectedItem}
                  setTrigger={setTrigger}
                  flag={flag}
                  setFlag={setFlag}
                  message={message}
                  setMessage={setMessage}
                  handleNotificationOpen={handleNotificationOpen}
                  fetchData={fetchData}
                />
              )}
          
        
        {(selectedService === "ancormanagement" ||
          params.id === "ancormanagement") &&
           (
            <>
              {userType === "cloud" ? (
                <AncorManagement
                  fetchData={fetchData}
                  setMessage={setMessage}
                  setFlag={setFlag}
                />
              ) : (
                <AncorManagementInHouse
                  fetchData={fetchData}
                  setMessage={setMessage}
                  setFlag={setFlag}
                />
              )}
            </>
          )}
        {(selectedService === "servicemanagement" ||
          params.id === "servicemanagement") && sessionId&&
           (
            <>
              {userType === "cloud" ? (
                <ServiceManagement
                  fetchData={fetchData}
                  setMessage={setMessage}
                  setFlag={setFlag}
                />
              ) : (
                <ServiceManagementInHouse
                  fetchData={fetchData}
                  setMessage={setMessage}
                  setFlag={setFlag}
                />
              )}
            </>
          )}
        {(selectedService === "policymanagement" ||
          params.id === "policymanagement") &&
          sessionId && (
            <PolicyManagement
              fetchData={fetchData}
              setMessage={setMessage}
              setFlag={setFlag}
            />
          )}
        {(selectedService === "profilemanagement" ||
          params.id === "profilemanagement") &&
          sessionId && (
            <ProfileManagement
              fetchData={fetchData}
              setMessage={setMessage}
              setFlag={setFlag}
            />
          )}
        {openMessage?.length > 0 &&
          openMessage?.map((item, index) => (
            <Snackbar
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              open={item.open}
              onClose={(event, reason) =>
                handleNotificationClose(event, reason, index)
              }
              key={`${item.message}-${index}`}
              autoHideDuration={2000}
              style={{ top: `${10 + index * 60}px` }}
            >
              <Alert
                onClose={(event, reason) => {
                  handleNotificationClose(event, reason, index);
                }}
                severity={
                  flag || item.status === "success" ? "success" : "error"
                }
                variant="filled"
                sx={{ width: "100%" }}
              >
                {item.message}
              </Alert>
            </Snackbar>
          ))}
      </div>
    </ValidatePasswordContext.Provider>
  );
}
export default DataComponent;
