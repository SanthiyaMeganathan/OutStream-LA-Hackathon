import React, { useState, useEffect } from "react";
import { useWallet } from "../context/WalletContext";
import Swal from "sweetalert2";
import "../styles/components/Navbar.css";

export default function Navbar() {
  const { account, connectWallet, disconnect } = useWallet();
  const [username, setUsername] = useState("");
  const [hoverInfo, setHoverInfo] = useState(false);

  useEffect(() => {
    if (account) {
      const savedUsers = JSON.parse(localStorage.getItem("walletUsernames") || "{}");
      setUsername(savedUsers[account] || "");
    }
  }, [account]);

  const handleConnect = async () => {
    try {
      const addr = await connectWallet();
      if (!addr) return;

      const savedUsers = JSON.parse(localStorage.getItem("walletUsernames") || "{}");
      let name = savedUsers[addr];

      if (!name) {
        const { value: inputUsername } = await Swal.fire({
          title: "Enter Username",
          input: "text",
          inputLabel: "Please enter a username for this wallet",
          inputPlaceholder: "Username",
          showCancelButton: false,
          inputValidator: (value) => !value && "You need to enter a username!",
        });

        if (!inputUsername) return;
        name = inputUsername;
        savedUsers[addr] = name;
        localStorage.setItem("walletUsernames", JSON.stringify(savedUsers));
      }

      setUsername(name);
      Swal.fire({
        icon: "success",
        title: "Wallet Connected",
        text: `${name} connected!`,
        timer: 1500,
        showConfirmButton: false,
      });
    } catch (err) {
      console.error(err);
      Swal.fire("Connection Failed", err.message || "Could not connect wallet", "error");
    }
  };

  const handleSwitchAccount = async () => {
    try {
      disconnect(); // Clear local connection state first
      await new Promise((r) => setTimeout(r, 200)); // brief delay
      await handleConnect(); // Reconnect (will show popup)
    } catch (e) {
      console.error(e);
    }
  };

  const editUsername = async () => {
    const savedUsers = JSON.parse(localStorage.getItem("walletUsernames") || "{}");

    const { value: inputUsername } = await Swal.fire({
      title: "Edit Username",
      input: "text",
      inputValue: username,
      inputLabel: "Update your username for this wallet",
      showCancelButton: true,
      inputValidator: (value) => !value && "Username cannot be empty!",
    });

    if (inputUsername) {
      savedUsers[account] = inputUsername;
      localStorage.setItem("walletUsernames", JSON.stringify(savedUsers));
      setUsername(inputUsername);
      Swal.fire({
        icon: "success",
        title: "Username Updated",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  };

  const copyAddress = () => {
    navigator.clipboard
      .writeText(account)
      .then(() =>
        Swal.fire({
          icon: "success",
          title: "Copied!",
          text: "Wallet address copied!",
          timer: 1200,
          showConfirmButton: false,
        })
      )
      .catch(() =>
        Swal.fire({ icon: "error", title: "Failed to copy" })
      );
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">OwnStream</span>
        <a href="/">Home</a>
        <a href="/upload">Upload</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/profile">Profile</a>
        <a href="/trending">Trending</a>
        <a href="/marketplace">Marketplace</a>
      </div>

      <div className="nav-right">
        <div
          className={`wallet-button ${account ? "connected" : ""}`}
          onClick={account ? () => setHoverInfo(!hoverInfo) : handleConnect}
        >
          {account ? "Connected" : "Connect Wallet"}
        </div>

        {account && hoverInfo && (
          <div className="wallet-hover-info">
            <p>
              <strong>Username:</strong> {username}{" "}
              <button onClick={editUsername} className="edit-btn">
                ✏️
              </button>
            </p>
            <p>
              <strong>Address:</strong> {account.substring(0, 6)}...
              {account.slice(-4)}{" "}
              <button onClick={copyAddress} className="copy-btn">
                📋
              </button>
            </p>
            <button className="change-btn" onClick={handleSwitchAccount}>
              Change Account
            </button>
            <button className="disconnect-btn" onClick={disconnect}>
              Disconnect
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
