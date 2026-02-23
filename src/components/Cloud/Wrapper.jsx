import React,{useState} from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Dashboard from "./Dashboard/Dashboard";
import DataComponent from "./DataComponent/DataComponent";
import axios from "axios";
import UserTypeContext from "../../context/UserTypeContext";



function Wrapper() {
 
  const[tokenSet,setToken]=useState("");
  const [userType,setUserType]=useState("inhouse");
  // axios.interceptors.request.use(
  //   (config) => {
  //    const token = new URLSearchParams(
  //       new URL(window.location.href).search
  //     ).get("con-badge");

  //     if (token) {
  //       config.headers["con-badge"] = token.replaceAll(" ", "+");
  //       setToken(token);
  //       return config;
  //     }
     
  //     else
  //       window.location.replace(
  //         `${
  //           window.REACT_APP_DEVELOPMENT_SANER
  //         }index.jsp?errorMessage=User%20logged%20out.${getRedirectURL()}`
  //       );
  //   },
  //   (error) => {
  //     window.location.replace(
  //       `${
  //         window.REACT_APP_DEVELOPMENT_SANER
  //       }index.jsp?errorMessage=User%20logged%20out.${getRedirectURL()}`
  //     );
  //   }
  // );
  
  return (
    <UserTypeContext.Provider
    value={{
      userType:userType
    }}
  >
    <BrowserRouter basename="/ServerAdminUI">
    <Routes>
      <Route
        path="/services/:id"
        loader={({ params }) => {
          console.log(params.teamId); 
        }}
      
        action={({ params }) => {}}
        element={<DataComponent token={tokenSet}/>}
      />
    </Routes>
  </BrowserRouter>
  </UserTypeContext.Provider>
  );
}
export default Wrapper;
