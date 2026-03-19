import React from "react";
import ReactDOM from "react-dom/client";
import BankingDashboard from "./rc2";

const root = ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
);

root.render(
  <React.StrictMode>
    <BankingDashboard />
  </React.StrictMode>
);
