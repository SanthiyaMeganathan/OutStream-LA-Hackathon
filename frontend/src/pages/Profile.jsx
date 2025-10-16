import React from 'react';
import Navbar from '../components/Navbar';
import '../styles/pages/Profile.css';

export default function Profile() {
  return (
    <>
     
      <div className="page profile">
        <h1>Creator Profile</h1>
        <p>Name: Jane Doe</p>
        <p>Wallet: 0x123...abc</p>
        <button>Edit Profile</button>
      </div>
    </>
  );
}
