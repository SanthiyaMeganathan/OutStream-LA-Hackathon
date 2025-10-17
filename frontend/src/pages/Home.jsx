import React from "react";
import { useNavigate } from "react-router-dom";
import { useWallet } from "../context/WalletContext";
import '../styles/pages/Home.css';

export default function Home() {
  const navigate = useNavigate();
  const { account, connectWallet } = useWallet();

  const handleUploadClick = async () => {
    if (!account) {
      // If not connected, connect first
      try {
        await connectWallet();
        navigate("/upload");
      } catch (err) {
        console.error("Connection failed:", err);
      }
    } else {
      // Already connected, go to upload
      navigate("/upload");
    }
  };

  const handleGetStarted = async () => {
    if (!account) {
      await connectWallet();
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-text">
          <h1>OwnStream – Own Your Content, Track Reuse, Get Paid</h1>
          <p>
            Register your music, videos, and other creative content as NFTs, 
            track reuse with AI fingerprinting, and receive automatic royalties 
            via smart contracts.
          </p>
          <div className="hero-buttons">
            <button 
              className="cta-upload" 
              onClick={handleUploadClick}
            >
              {account ? "Upload Content" : "Connect & Upload"}
            </button>
            <button 
              className="cta-secondary" 
              onClick={handleGetStarted}
            >
              {account ? "View Dashboard" : "Get Started"}
            </button>
          </div>
          {account && (
            <p className="connected-status">
              ✅ Wallet Connected - Ready to upload!
            </p>
          )}
        </div>
        <div className="hero-image">
          <img 
            src="https://copilot.microsoft.com/th/id/BCO.0cc2542d-714a-4c8f-ad9e-9f4520addd35.png" 
            alt="OwnStream Platform" 
          />
        </div>
      </section>

      {/* How It Works Section */}
      <section className="how-it-works">
        <h2>How It Works</h2>
        <div className="steps">
          <div className="step">
            <div className="step-number">1</div>
            <h3>Upload Your Content</h3>
            <p>
              Select your music, video, or creative file and add metadata 
              like title & description. Your content is stored on IPFS.
            </p>
          </div>
          <div className="step">
            <div className="step-number">2</div>
            <h3>Fingerprint & Mint</h3>
            <p>
              Our AI generates a unique fingerprint for your content and 
              mints it as an NFT on Sepolia testnet for proof of ownership.
            </p>
          </div>
          <div className="step">
            <div className="step-number">3</div>
            <h3>Track & Earn</h3>
            <p>
              Automatically detect reuses and remixes of your content, and 
              receive royalties directly via smart contracts.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <h2>Why Choose OwnStream?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🔐</div>
            <h3>True Ownership</h3>
            <p>Your content, your NFT, your rights - all secured on blockchain</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI Detection</h3>
            <p>Advanced fingerprinting detects reuse and remixes automatically</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Automatic Royalties</h3>
            <p>Smart contracts ensure you get paid when your content is used</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-time Dashboard</h3>
            <p>Track uploads, earnings, and content usage all in one place</p>
          </div>
        </div>
      </section>

      {/* Demo Preview Section */}
      <section className="demo-testimonial">
        <h2>See OwnStream in Action</h2>
        <p>Join creators who are already protecting their content and earning royalties</p>
        <div className="demo-placeholder">
          <div className="demo-card">
            <span className="demo-icon">🎵</span>
            <h4>Music NFTs</h4>
            <p>Track every play and remix</p>
          </div>
          <div className="demo-card">
            <span className="demo-icon">🎬</span>
            <h4>Video NFTs</h4>
            <p>Protect your visual content</p>
          </div>
          <div className="demo-card">
            <span className="demo-icon">🎨</span>
            <h4>Digital Art</h4>
            <p>Prove authenticity</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="final-cta">
        <h2>Ready to Own Your Content?</h2>
        <p>Start protecting your creative work today</p>
        <button className="cta-large" onClick={handleUploadClick}>
          {account ? "Start Uploading" : "Connect Wallet to Begin"}
        </button>
      </section>
    </div>
  );
}