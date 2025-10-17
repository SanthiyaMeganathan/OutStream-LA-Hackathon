// frontend/src/contracts/useContract.js

import { useState, useEffect } from 'react';
import { ethers } from 'ethers';
import { useWallet } from '../context/WalletContext';
import { CONTRACT_ADDRESS, CONTRACT_ABI, isCorrectNetwork } from './contractInfo';

/**
 * Custom hook to interact with OwnStream smart contract
 */
export const useContract = () => {
  const { provider, signer, account, chainId } = useWallet();
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize contract when wallet connects
  useEffect(() => {
    if (signer && CONTRACT_ADDRESS && CONTRACT_ABI.length > 0) {
      try {
        const contractInstance = new ethers.Contract(
          CONTRACT_ADDRESS,
          CONTRACT_ABI,
          signer
        );
        setContract(contractInstance);
        setError(null);
      } catch (err) {
        console.error("Error initializing contract:", err);
        setError("Failed to initialize contract");
      }
    }
  }, [signer]);

  // Expose contract globally for console testing
  useEffect(() => {
    if (contract) {
      window.contract = contract;
      console.log('✅ Contract functions are now available under window.contract');
    }
  }, [contract]);

  /**
   * Register new content as NFT
   */
  const registerContent = async (title, description, ipfsHash, contentType, aiFingerprint) => {
    if (!contract) throw new Error("Contract not initialized");
    if (!isCorrectNetwork(chainId)) throw new Error("Please switch to Sepolia network");

    setLoading(true);
    setError(null);

    try {
      console.log("Registering content...", { title, ipfsHash, aiFingerprint });

      const tx = await contract.registerContent(
        title,
        description,
        ipfsHash,
        contentType,
        aiFingerprint
      );

      console.log("Transaction sent:", tx.hash);
      const receipt = await tx.wait();
      console.log("Transaction confirmed:", receipt);

      // Extract token ID from event
      const event = receipt.logs.find(log => {
        try {
          const parsedLog = contract.interface.parseLog(log);
          return parsedLog.name === 'ContentRegistered';
        } catch {
          return false;
        }
      });

      let tokenId = null;
      if (event) {
        const parsedLog = contract.interface.parseLog(event);
        tokenId = parsedLog.args.tokenId.toString();
      }

      setLoading(false);
      return { success: true, tokenId, txHash: tx.hash };
    } catch (err) {
      console.error("Error registering content:", err);
      setLoading(false);
      setError(err.message);
      throw err;
    }
  };

  /**
   * Get all content owned by a creator
   */
  const getCreatorContent = async (creatorAddress) => {
    if (!contract) throw new Error("Contract not initialized");

    try {
      const tokenIds = await contract.getCreatorContent(creatorAddress || account);
      return tokenIds.map(id => id.toString());
    } catch (err) {
      console.error("Error getting creator content:", err);
      throw err;
    }
  };

  /**
   * Get content metadata by token ID
   */
  const getContentMetadata = async (tokenId) => {
    if (!contract) throw new Error("Contract not initialized");

    try {
      const metadata = await contract.getContentMetadata(tokenId);
      return {
        title: metadata.title,
        description: metadata.description,
        ipfsHash: metadata.ipfsHash,
        contentType: metadata.contentType,
        aiFingerprint: metadata.aiFingerprint,
        creator: metadata.creator,
        timestamp: metadata.timestamp.toString(),
        totalEarnings: ethers.formatEther(metadata.totalEarnings),
        isActive: metadata.isActive
      };
    } catch (err) {
      console.error("Error getting content metadata:", err);
      throw err;
    }
  };

  /**
   * Get creator's total earnings
   */
  const getCreatorEarnings = async (creatorAddress) => {
    if (!contract) throw new Error("Contract not initialized");

    try {
      const earnings = await contract.getCreatorEarnings(creatorAddress || account);
      return ethers.formatEther(earnings);
    } catch (err) {
      console.error("Error getting creator earnings:", err);
      throw err;
    }
  };

  /**
   * Report content reuse and pay royalty
   */
  const reportReuse = async (tokenId, platform, royaltyAmount) => {
    if (!contract) throw new Error("Contract not initialized");
    if (!isCorrectNetwork(chainId)) throw new Error("Please switch to Sepolia network");

    setLoading(true);
    setError(null);

    try {
      const tx = await contract.reportReuse(tokenId, platform, {
        value: ethers.parseEther(royaltyAmount)
      });

      console.log("Royalty payment sent:", tx.hash);
      const receipt = await tx.wait();
      console.log("Payment confirmed:", receipt);

      setLoading(false);
      return { success: true, txHash: tx.hash };
    } catch (err) {
      console.error("Error reporting reuse:", err);
      setLoading(false);
      setError(err.message);
      throw err;
    }
  };

  /**
   * Get reuse history for content
   */
  const getReuseHistory = async (tokenId) => {
    if (!contract) throw new Error("Contract not initialized");

    try {
      const history = await contract.getReuseHistory(tokenId);
      return history.map(record => ({
        contentId: record.contentId.toString(),
        reuser: record.reuser,
        platform: record.platform,
        timestamp: record.timestamp.toString(),
        royaltyPaid: ethers.formatEther(record.royaltyPaid)
      }));
    } catch (err) {
      console.error("Error getting reuse history:", err);
      throw err;
    }
  };

  /**
   * Get total supply of minted NFTs
   */
  const getTotalSupply = async () => {
    if (!contract) throw new Error("Contract not initialized");

    try {
      const supply = await contract.getTotalSupply();
      return supply.toString();
    } catch (err) {
      console.error("Error getting total supply:", err);
      throw err;
    }
  };

  /**
   * Deactivate content (stop accepting royalties)
   */
  const deactivateContent = async (tokenId) => {
    if (!contract) throw new Error("Contract not initialized");

    setLoading(true);
    try {
      const tx = await contract.deactivateContent(tokenId);
      await tx.wait();
      setLoading(false);
      return { success: true };
    } catch (err) {
      console.error("Error deactivating content:", err);
      setLoading(false);
      throw err;
    }
  };

  /**
   * Reactivate content
   */
  const reactivateContent = async (tokenId) => {
    if (!contract) throw new Error("Contract not initialized");

    setLoading(true);
    try {
      const tx = await contract.reactivateContent(tokenId);
      await tx.wait();
      setLoading(false);
      return { success: true };
    } catch (err) {
      console.error("Error reactivating content:", err);
      setLoading(false);
      throw err;
    }
  };

  return {
    contract,
    loading,
    error,
    registerContent,
    getCreatorContent,
    getContentMetadata,
    getCreatorEarnings,
    reportReuse,
    getReuseHistory,
    getTotalSupply,
    deactivateContent,
    reactivateContent
  };
};
