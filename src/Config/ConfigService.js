import axios from "axios";

export function userActions(body, auth) {
  console.log(auth, "auth in user actions");
  return axios
    .post(String(window.REACT_APP_DEVELOPMENT_SERVERADMINUI), body, {
      headers: {
        "Content-Type": "application/json",
        Authorization:
          "SAML " +
          "ZXlKaGJHY2lPaUpJVXpVeE1pSjkuZXlKbGVIQWlPakkxTlRZd05UYzJNREFzSW1wMGFTSTZJbk53TVRWd2FqVnlkRFJwZWpOcmFDSXNJbWx6Y3lJNklqbGlaREJtTXpOaExUVXlaRGN0Tkdaa1pTMWhZalpoTFdRMk56WXhaamcyWmpGak9TSXNJbWxoZENJNk1UYzNNVE14T1RNNE1YMC5taTlUYTNZamNtTHhaVWpkQTktZXBSOHYxTXh2eUx1VGJXSDBKMHE2bEs2cWdaRHJHcG1WVWdFZzJ4MDNFYXlGM01oUER6QThTSHc4LWc2aElnaVNnZw==",
        credentials: "include",
        "User-Agent": "ServerAdminUI",
      },
    })
    .then((response) => {
      return response;
    })
    .catch((err) => {
      return err;
    });
}

export function userLogin(route, body) {
  return axios
    .post(
      String(window.REACT_APP_DEVELOPMENT_SERVERADMINUI_RECENT_ACTIVITY) +
        route,
      body,
    )
    .then((response) => {
      return response;
    })
    .catch((err) => {
      return err;
    });
}
export function userLogout(route, auth) {
  return axios
    .get(
      String(window.REACT_APP_DEVELOPMENT_SERVERADMINUI_RECENT_ACTIVITY) +
        route,
      {
        headers: {
          Authorization: "Bearer " + auth,
        },
      },
    )
    .then((response) => {
      return response;
    })
    .catch((err) => {
      return err;
    });
}

export function recentActivity(route) {
  return axios
    .get(
      String(window.REACT_APP_DEVELOPMENT_SERVERADMINUI_RECENT_ACTIVITY) +
        route,
      {},
      {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          // "User-Agent":"ServerAdminUI"
        },
      },
    )
    .then((response) => {
      console.log(response, "response");
      return response;
    })
    .catch((err) => {
      return err;
    });
}

export function getSession(route) {
  return axios
    .get(
      String(window.REACT_APP_DEVELOPMENT_HOST) + route,
      {},
      {
        headers: {
          "User-Agent": "ServerAdminUI",
        },
      },
    )
    .then((response) => {
      return response.data;
    })
    .catch((err) => {
      return err;
    });
}
