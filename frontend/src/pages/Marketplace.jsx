import React from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import '../styles/pages/Marketplace.css';

export default function Marketplace() {
  return (
    <>
     
      <div className="page marketplace">
        <h1>Marketplace</h1>
        <Card title="Song NFT" description="Buy fractional ownership" />
      </div>
    </>
  );
}
