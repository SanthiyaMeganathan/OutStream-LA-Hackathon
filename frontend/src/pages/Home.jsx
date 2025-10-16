// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import '../styles/pages/Home.css';

export default function Home() {
  const navigate = useNavigate(); // React Router hook

  const handleUploadClick = () => {
    navigate("/upload"); // Navigate to Upload page
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>OwnStream – Own Your Content, Track Reuse, Get Paid</h1>
          <p>Register your music, videos, and other creative content as NFTs, track reuse, and receive automatic royalties.</p>
          <div className="hero-buttons">
            <button 
              className="cta-upload" 
              onClick={handleUploadClick} // added navigation
            >
              Upload Content
            </button>
          </div>
        </div>
        <div className="hero-image">
          <img 
            src="https://copilot.microsoft.com/th/id/BCO.0cc2542d-714a-4c8f-ad9e-9f4520addd35.png" 
            alt="OwnStream Hero" 
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <h3>1. Upload Your Content</h3>
            <p>Select your music, video, or creative file and add metadata like title & description.</p>
          </div>
          <div className="step">
            <h3>2. Fingerprint & Mint</h3>
            <p>Our AI fingerprints your content and mints it as an NFT on Sepolia testnet.</p>
          </div>
          <div className="step">
            <h3>3. Track & Earn</h3>
            <p>Detect reuses/remixes automatically and receive royalties directly via smart contracts.</p>
          </div>
        </div>
      </section>

      {/* Optional Demo / Testimonial Section */}
      <section className="demo-testimonial">
        <h2>See OwnStream in Action</h2>
        <p>Quick preview of uploaded content, NFT ownership, and earnings dashboard.</p>
        <div className="demo-placeholder">
          <div className="demo-card">🎵 Song NFT Example</div>
          <div className="demo-card">🎬 Video NFT Example</div>
        </div>
      </section>
    </div>
  );
}
