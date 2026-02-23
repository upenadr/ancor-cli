import React, { useState, useEffect, useMemo,useContext } from "react";
import Header from "../Header/Header";
import Sidebar from "../Sidebar/Sidebar";
import {userActions,getSession } from "../../../Config/ConfigService";
import Users from "../../Cloud/UserManagement/Users/Users";
import CircularProgress from "@mui/material/CircularProgress";
import AncorManagement from "../../Cloud/AncorManagement/AncorManagement";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import ServiceManagement from "../../Cloud/ServiceManagement/ServiceManagement";
import PolicyManagement from "../../Cloud/PolicyManagement/PolicyManagement";
import ProfileManagement from "../../Cloud/ProfileManagement/ProfileManagement";
import { useParams } from "react-router-dom";
import UserTypeContext from "../../../context/UserTypeContext";

function DataComponent({token}) {
  let params = useParams();

  const [selectedItem, setSelectedItem] = useState("");
  const [rows, setRows] = useState([]);
  const [columns, setColumns] = useState([]);
  const [stArray, setstArray] = useState([]);
  const [isLoading, setIsLoading] = useState();
  const [rowsCopy, setRowsCopy] = useState([]);
  const [alertVisibility, setAlertVisibility] = useState(false);
  const [adminUsers, setAdminUsers] = useState([]);
  const [applicationUsers, setApplicationUsers] = useState([]);
  const [ancorUser, setAncorUser] = useState([]);
  const [flag, setFlag] = useState(false);
  const [otherUsers, setOtherUsers] = useState([]);
  const prevState = 0;
  const [manualtrigger, setmanualTrigger] = useState(prevState);
  let count = 0;
  const[trueFlag,setTrueFlag]=useState(false);
  const{userType}=useContext(UserTypeContext);
  const [message, setMessage] = useState("");
  const [trigger, setTrigger] = useState(count);
  const [selectedService, setSelectedService] = useState("");
  const [state, setState] = useState({
    vertical: "top",
    horizontal: "center",
    open: false,
  });
  const { vertical, horizontal, open } = state;

  let statusArray = [];
  let newRowAdmin = [];
  let newRowApplicationUser = [];
  let ancor = [];
  let others = [];
  
  console.log(userType,"usertype");

  const FetchUsers = async () => {
    setIsLoading(true);
   
    const auth = await getSession("getSession");
    const request = {
      request: {
        method: "listAllUsers",
      },
    };
    const result = await userActions(request, auth);

    const resdata = Object.keys(result.data.allUsers[0]);
    setColumns(resdata);
    setRows(result.data.allUsers);
    setColumns(resdata);
    setRowsCopy(result.data.allUsers);
    result.data.allUsers.forEach((row) => {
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
    // setIsLoading(false);
    setTrueFlag(true);
  };

  const getAPIStatus = async () => {
    let request;

    localStorage.setItem(
      "setAuth",
      "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakU1TWpRNU1EVTJNREFzSW1wMGFTSTZJbk53TVdwMWR6aDFZMlpwTW5WcVlTSXNJbWx6Y3lJNklqUXpORGRsWkdJM0xURTRNRFV0TkRkbU9TMWlOMkl3TFRsbVlqTXhaVGd5TnpNeE5TSjkubTNmQUV4Y2Y2Sm9td3VRaFlJZnlEWktVeVNaR0NfS28yY2JRRTdCd2xTQ3dzaDZ3cThFTERTcEdIVENfRFZUYkpzYXNIbm42bl8yRm5VMG1QdFY0Wmc="
    );
    const auth = localStorage.getItem("setAuth");
    // console.log(, "rows yeppy");
    if (rows.length > 0) {
      for (let i = 0; i < rows?.length; i++) {
        request = {
          request: {
            method: "getAPIKeyStatus",
            parameters: {
              parameterset: [
                {
                  parameter: [
                    {
                      key: "loginid",
                      value: rows[i]["Login Id"],
                    },
                  ],
                },
              ],
            },
          },
        };

        const result = await userActions(request, auth);
        if (result) {
          const apiData = result?.data?.response?.results?.result;
          let parameterset;
          if (Array.isArray(apiData)) {
            apiData.forEach((item) => {
              if (item.status === "success") {
                const splitResult = item.reason.split(" ");

                let status;

                if (splitResult.includes("enabled")) {
                  status = "enabled";
                } else if (splitResult.includes("disabled")) {
                  status = "disabled";
                }

                parameterset = {
                  parameter: [
                    { login_id: rows[i]["Login Id"], Status: status },
                  ],
                };
                statusArray.push(parameterset);
                console.log(statusArray, "st arry");
              } else if (item.status === "fail") {
                parameterset = {
                  parameter: [
                    { login_id: rows[i]["Login Id"], Status: "unknown" },
                  ],
                };
                statusArray.push(parameterset);
                //  statusArray.push()
              }
            });
          }
        }
      }
    }
    if (statusArray?.length === rows.length) {
      setstArray(statusArray);
    }
  };

  const fetchData = async (methodName, parameterset, apiResponse) => {
    let resp;
    let result;
   
    const auth = await getSession("getSession");
    const request = {
      request: {
        method: methodName,
        parameters: {
          parameterset: parameterset,
        },
      },
    };
    result = await userActions(request, auth);
    console.log(result, "result");
    if (result) {
      const resultData = result?.data?.response?.results?.result;
      if (Array.isArray(resultData)) {
        resultData.forEach((item) => {
          if (item.status === "success") {
            resp = true;
            // setMessage(item.reason);
            // setFlag(true);
          } else if (item.status === "fail") {
            resp = false;
            setMessage(item.reason);
          }
        });
      }
    }
    if (apiResponse) {
      return result;
    } else {
      return resp;
    }
  };

  const FilterUsers = async () => {
    if (rows?.length > 0 && selectedItem) {
      if (selectedItem === "adminusers" && adminUsers?.length>0) {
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
  const handleNotificationOpen = (newState) => () => {
    setState({ ...newState, open: true });
  };

  const handleNotificationClose = (event, reason) => {
    console.log(event, reason);
    if (reason === "clickaway") {
      return;
    }
    setState({ ...state, open: false });
  };
  useEffect(() => {
    if (!state.open) {
      setFlag(false);
    }
  }, [state]);

  useEffect(() => {
    if (params.id === "usermanagement" || selectedItem?.length > 0) {
      const fetchData = async () => {
      await FetchUsers();
      };
     
      fetchData();
    }
  }, [params.id]);

  useEffect(()=>{
    if(trueFlag){
      setIsLoading(false);
      console.log("loading set to false",rows,"rows")
    }
  },[rows])

  useEffect(() => {
    FilterUsers();
  }, [selectedItem, trigger]);

  useEffect(() => {
    if (message.length > 0) {
      handleNotificationOpen({
        vertical: "top",
        horizontal: "right",
        open: true,
      })();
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
    }
    else if (params.id === "profilemanagement") {
      setSelectedService("profilemanagement");
    }
  }, [params.id]);

  return (
    <div style={{ width: "100%", position: "relative" }}>
      <Header />
      <Sidebar
        setSelectedItem={setSelectedItem}
        selectedItem={selectedItem}
        setSelectedService={setSelectedService}
        selectedService={selectedService}
        token={token}
      />

      {isLoading ? (
        <div style={{ position: "absolute", left: "50%", top: "300px" }}>
          <CircularProgress />
        </div>
     
      ):(
        <>
       { rows?.length > 0 &&
        columns?.length > 0 &&
        selectedItem &&
        !selectedService && (
          <div>
            <Users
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
          </div>
        )}
        </>
      )}
      {(selectedService === "ancormanagement" ||
        params.id === "ancormanagement") &&
        !isLoading && (
          <AncorManagement
            fetchData={fetchData}
            setMessage={setMessage}
            setFlag={setFlag}
          />
        )}
      {(selectedService === "servicemanagement" ||
        params.id === "servicemanagement") &&
        !isLoading && <ServiceManagement />}
      {(selectedService === "policymanagement" ||
        params.id === "policymanagement") &&
        !isLoading && (
          <PolicyManagement
            fetchData={fetchData}
            setMessage={setMessage}
            setFlag={setFlag}
          />
        )}
         {(selectedService === "profilemanagement" ||
        params.id === "profilemanagement") &&
        !isLoading && <ProfileManagement  fetchData={fetchData}
        setMessage={setMessage}
        setFlag={setFlag}/>}
      <Snackbar
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
        open={open}
        onClose={(event, reason) => handleNotificationClose(event, reason)}
        key={vertical + horizontal}
        autoHideDuration={2000}
      >
        {message?.length > 0 && (
          <Alert
            onClose={(event, reason) => {
              handleNotificationClose(event, reason);
            }}
            severity={flag ? "success" : "error"}
            variant="filled"
            sx={{ width: "100%" }}
          >
            {message}
          </Alert>
        )}
      </Snackbar>
    </div>
  );
}
export default DataComponent;
