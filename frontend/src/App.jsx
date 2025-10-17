// src/App.jsx
import React from "react";
import Navbar from "./components/Navbar.jsx";
import AppRoutes from "./routes/AppRoutes.jsx";
import ContractTester from "./components/ContractTester.jsx";
import "./styles/components/Navbar.css";

function App() {
  return (
    <div className="app-container">
      {/* Navbar always on top */}
      <Navbar />

      {/* Main content area */}
      <main className="main-content">
        <AppRoutes />
      </main>

      {/* Optional: ContractTester for debugging/testing */}
      <aside className="contract-tester">
        <ContractTester />
      </aside>
    </div>
  );
}

export default App;
