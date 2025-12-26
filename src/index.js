import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import common_it from "./translations/it/common.json";
import common_en from "./translations/en/common.json";
import { I18nextProvider } from "react-i18next";
import i18next from "i18next";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { Provider } from "react-redux";
import store from "./store";
import { GoogleOAuthProvider } from "@react-oauth/google";

const lan = localStorage.getItem("language") || "en";
i18next.init({
  fallbackLng: "en",
  interpolation: { escapeValue: false }, // React already does escaping
  lng: lan,
  resources: {
    en: {
      common: common_en, // 'common' is our custom namespace
    },
    it: {
      common: common_it,
    },
  },
});

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <GoogleOAuthProvider clientId="test-205798191841-d8u770i3uo3fg3e67ocgulnsr1anv2eb.apps.googleusercontent.com">
    <I18nextProvider i18n={i18next}>
      <BrowserRouter basename={process.env.REACT_APP_HOME_PAGE}>
        <Provider store={store}>
          <Toaster position="bottom-right" />
          <App />
        </Provider>
      </BrowserRouter>
    </I18nextProvider>
  </GoogleOAuthProvider>
);

reportWebVitals();
