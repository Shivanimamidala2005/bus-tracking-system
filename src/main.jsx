import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App";
import "leaflet/dist/leaflet.css";

import { AuthProvider } from "./context/AuthContext";
import { BusProvider } from "./context/BusContext";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <AuthProvider>
      <BusProvider>
        <App />
      </BusProvider>
    </AuthProvider>
  </BrowserRouter>,
);
