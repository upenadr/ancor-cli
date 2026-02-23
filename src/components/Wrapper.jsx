import React, { useState, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import DataComponent from "../components/DataComponent/DataComponent";
import axios from "axios";
import UserTypeContext from "../context/UserTypeContext";
import AccountUsers from "./Cloud/UserManagement/AccountUsers/AccountUsers";
import { getSession } from "../Config/ConfigService";
import KibanaDashboard from "./KibanaDashboard";

function Wrapper() {
  const [tokenSet, setToken] = useState("");
  const [userType, setUserType] = useState("cloud");
  const [selectedService, setSelectedService] = useState("");
  const [selectedItem, setSelectedItem] = useState("");
  const [adminId, setAdminId] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [allIds, setAllIds] = useState([]);

  const setSession = async () => {
    const auth = await getSession("getSession");
    if (auth) {
      setSessionId(
        "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakkxTlRZd05UYzJNREFzSW1wMGFTSTZJbk53TVRWd2FqVnlkRFJwZWpOcmFDSXNJbWx6Y3lJNklqbGlaREJtTXpOaExUVXlaRGN0Tkdaa1pTMWhZalpoTFdRMk56WXhaamcyWmpGak9TSXNJbWxoZENJNk1UYzNNVE14T1RNNE1YMC5taTlUYTNZamNtTHhaVWpkQTktZXBSOHYxTXh2eUx1VGJXSDBKMHE2bEs2cWdaRHJHcG1WVWdFZzJ4MDNFYXlGM01oUER6QThTSHc4LWc2aElnaVNnZw==",
      );
    }
  };

  useEffect(() => {
    setSession();
  }, []);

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
        userType: userType,
        selectedService: selectedService,
        setSelectedService: setSelectedService,
        selectedItem: selectedItem,
        setSelectedItem: setSelectedItem,
        tokenSet: tokenSet,
        adminId: adminId,
        setAdminId: setAdminId,
        sessionId: sessionId,
        allIds: allIds,
        setAllIds: setAllIds,
      }}
    >
      <BrowserRouter basename="/ServerAdminUI">
        <Routes>
          {sessionId && (
            <Route
              path="/services/:id"
              element={<DataComponent token={tokenSet} />}
            />
          )}
          <Route
            path="/services/usermanagement/accounts"
            element={<AccountUsers />}
          />
        </Routes>
      </BrowserRouter>
    </UserTypeContext.Provider>
  );
}
export default Wrapper;
