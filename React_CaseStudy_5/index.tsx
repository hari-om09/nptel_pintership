/**
 * Entry point for the NewsFleet Dashboard
 */

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./rc5.css";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
