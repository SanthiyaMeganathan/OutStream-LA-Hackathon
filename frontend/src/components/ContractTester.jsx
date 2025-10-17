// frontend/src/components/ContractTester.jsx
import { useEffect } from 'react';
import { useContract } from '../contracts/useContract';
import { useWallet } from '../context/WalletContext';

const ContractTester = () => {
  const { contract, registerContent, getCreatorContent, getContentMetadata, getCreatorEarnings, reportReuse, getReuseHistory, getTotalSupply, deactivateContent, reactivateContent } = useContract();
  const { account } = useWallet();

  useEffect(() => {
    if (account && contract) { // ✅ Wait for contract initialization
      // Expose all functions to window for console testing
      window.contract = {
        account,
        registerContent,
        getCreatorContent: () => getCreatorContent(account),
        getContentMetadata,
        getCreatorEarnings: () => getCreatorEarnings(account),
        reportReuse,
        getReuseHistory,
        getTotalSupply,
        deactivateContent,
        reactivateContent
      };
      console.log("✅ Contract functions are now available under window.contract");
    }
  }, [account, contract]); // ✅ Depend on contract

  return null; // No UI needed
};

export default ContractTester;
