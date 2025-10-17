import React, { createContext, useContext, useState } from "react";
import { ethers } from "ethers";

const WalletContext = createContext();

export const WalletProvider = ({ children }) => {
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);
  const [account, setAccount] = useState(null);
  const [chainId, setChainId] = useState(null);
  const [networkName, setNetworkName] = useState("");

  // --- Connect wallet - FORCES MetaMask popup ---
  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("MetaMask not installed!");
      throw new Error("MetaMask not installed");
    }

    try {
      console.log("🔌 Requesting wallet connection...");

      // OPTION 1: Request permissions (forces popup even if already connected)
      await window.ethereum.request({
        method: "wallet_requestPermissions",
        params: [{ eth_accounts: {} }],
      });

      // OPTION 2: Then request accounts
      const accounts = await window.ethereum.request({ 
        method: "eth_requestAccounts" 
      });

      console.log("📋 Accounts received:", accounts);

      if (!accounts || accounts.length === 0) {
        throw new Error("No accounts selected");
      }

      const p = new ethers.BrowserProvider(window.ethereum);
      const s = await p.getSigner();
      const addr = await s.getAddress();
      const net = await p.getNetwork();

      setProvider(p);
      setSigner(s);
      setAccount(addr);
      setChainId(Number(net.chainId));
      setNetworkName(net.name || "Unknown");

      console.log(`✅ Connected to ${net.name} (Chain ID: ${net.chainId})`);
      console.log(`✅ Account: ${addr}`);

      return addr;
    } catch (error) {
      console.error("❌ Connection error:", error);
      
      // User rejected the request
      if (error.code === 4001) {
        console.log("User rejected connection");
      }
      
      throw error;
    }
  };

  // --- Disconnect wallet - clears everything ---
  const disconnect = () => {
    setSigner(null);
    setAccount(null);
    setChainId(null);
    setNetworkName("");
    setProvider(null);
    console.log("🔌 Wallet disconnected - all state cleared");
  };

  return (
    <WalletContext.Provider
      value={{
        provider,
        signer,
        account,
        chainId,
        networkName,
        connectWallet,
        disconnect,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};

// ✅ Custom hook to access wallet context
export const useWallet = () => useContext(WalletContext);