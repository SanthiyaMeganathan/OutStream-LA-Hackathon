// frontend/src/contracts/contractHelpers.js

import { ethers } from 'ethers';

/**
 * Generate a simple AI fingerprint (placeholder)
 * In production, this would come from your AI backend
 */
export const generateFingerprint = (fileName) => {
  const timestamp = Date.now();
  const random = Math.random().toString(36).substring(7);
  return `fp_${fileName}_${timestamp}_${random}`;
};

/**
 * Format Ethereum address for display
 */
export const formatAddress = (address) => {
  if (!address) return '';
  return `${address.substring(0, 6)}...${address.slice(-4)}`;
};

/**
 * Format ETH amount for display
 */
export const formatEth = (weiAmount) => {
  try {
    return parseFloat(weiAmount).toFixed(4);
  } catch {
    return '0.0000';
  }
};

/**
 * Format timestamp to readable date
 */
export const formatDate = (timestamp) => {
  if (!timestamp) return '';
  const date = new Date(Number(timestamp) * 1000);
  return date.toLocaleDateString() + ' ' + date.toLocaleTimeString();
};

/**
 * Get content type from file
 */
export const getContentType = (file) => {
  const type = file.type;
  if (type.startsWith('audio/')) return 'audio';
  if (type.startsWith('video/')) return 'video';
  if (type.startsWith('image/')) return 'image';
  return 'other';
};

/**
 * Validate content data before minting
 */
export const validateContentData = (title, ipfsHash, fingerprint) => {
  const errors = [];
  
  if (!title || title.trim().length === 0) {
    errors.push('Title is required');
  }
  
  if (title && title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }
  
  if (!ipfsHash || ipfsHash.trim().length === 0) {
    errors.push('IPFS hash is required');
  }
  
  if (!fingerprint || fingerprint.trim().length === 0) {
    errors.push('AI fingerprint is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Parse transaction error messages
 */
export const parseContractError = (error) => {
  if (!error) return 'Unknown error occurred';
  
  const message = error.message || error.toString();
  
  // User rejected transaction
  if (message.includes('user rejected') || message.includes('User denied')) {
    return 'Transaction was rejected by user';
  }
  
  // Insufficient funds
  if (message.includes('insufficient funds')) {
    return 'Insufficient ETH balance for transaction';
  }
  
  // Content already registered
  if (message.includes('Content already registered')) {
    return 'This content has already been registered';
  }
  
  // Not the owner
  if (message.includes('Not the content owner')) {
    return 'You are not the owner of this content';
  }
  
  // Gas estimation failed
  if (message.includes('gas')) {
    return 'Transaction may fail. Please check your inputs.';
  }
  
  return message.substring(0, 100); // Truncate long errors
};

/**
 * Get Sepolia Etherscan link for transaction
 */
export const getEtherscanLink = (txHash) => {
  return `https://sepolia.etherscan.io/tx/${txHash}`;
};

/**
 * Get Sepolia Etherscan link for address
 */
export const getAddressLink = (address) => {
  return `https://sepolia.etherscan.io/address/${address}`;
};

/**
 * Calculate estimated gas cost (in ETH)
 */
export const estimateGasCost = async (provider, gasLimit) => {
  try {
    const feeData = await provider.getFeeData();
    const gasPrice = feeData.gasPrice;
    const cost = gasPrice * BigInt(gasLimit);
    return ethers.formatEther(cost);
  } catch (err) {
    console.error('Error estimating gas:', err);
    return '0.001'; // Default estimate
  }
};

/**
 * Check if user has enough ETH for transaction
 */
export const checkBalance = async (provider, address, requiredAmount) => {
  try {
    const balance = await provider.getBalance(address);
    const required = ethers.parseEther(requiredAmount.toString());
    return balance >= required;
  } catch (err) {
    console.error('Error checking balance:', err);
    return false;
  }
};

/**
 * Wait for transaction with timeout
 */
export const waitForTransaction = async (provider, txHash, timeout = 60000) => {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      reject(new Error('Transaction timeout'));
    }, timeout);

    provider.waitForTransaction(txHash).then((receipt) => {
      clearTimeout(timeoutId);
      resolve(receipt);
    }).catch((err) => {
      clearTimeout(timeoutId);
      reject(err);
    });
  });
};

/**
 * Get IPFS gateway URL
 */
export const getIpfsUrl = (ipfsHash) => {
  if (!ipfsHash) return '';
  
  // Remove ipfs:// prefix if present
  const hash = ipfsHash.replace('ipfs://', '');
  
  return `https://gateway.pinata.cloud/ipfs/${hash}`;
};