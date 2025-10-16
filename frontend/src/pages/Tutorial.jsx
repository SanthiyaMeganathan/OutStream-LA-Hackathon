import React from 'react';
import Navbar from '../components/Navbar';
import Carousel from '../components/Carousel';
import '../styles/pages/Tutorial.css';

export default function Tutorial() {
  const steps = [
    '1️⃣ Upload your content',
    '2️⃣ Get AI fingerprint',
    '3️⃣ Mint NFT proof of ownership',
    '4️⃣ Earn royalties automatically',
  ];

  return (
    <>
 
      <div className="page tutorial">
        <h1>How OwnStream Works</h1>
        <Carousel items={steps} />
      </div>
    </>
  );
}
