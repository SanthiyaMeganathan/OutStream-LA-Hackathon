import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { WalletProvider } from "./context/WalletContext.jsx"; // <-- import provider

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <WalletProvider> {/* <-- wrap App inside WalletProvider */}
        <App />
      </WalletProvider>
    </BrowserRouter>
  </React.StrictMode>
);
