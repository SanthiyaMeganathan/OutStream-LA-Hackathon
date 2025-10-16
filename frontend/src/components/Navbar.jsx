import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/components/Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">OwnStream</Link>
      </div>

      <ul className="nav-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/upload">Upload</Link></li>
        <li><Link to="/dashboard">Dashboard</Link></li>
        <li><Link to="/profile">Profile</Link></li>
        <li><Link to="/trending">Trending</Link></li>
        <li><Link to="/marketplace">Marketplace</Link></li>
      </ul>

      <button className="connect-wallet">Connect Wallet</button>
    </nav>
  );
}
