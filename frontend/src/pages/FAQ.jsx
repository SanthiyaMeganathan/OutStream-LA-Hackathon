import React from 'react';
import Navbar from '../components/Navbar';
import Accordion from '../components/Accordion';
import '../styles/pages/FAQ.css';

export default function FAQ() {
  return (
    <>
    
      <div className="page faq">
        <h1>FAQ</h1>
        <Accordion title="How do I upload content?">
          Upload through the “Upload” page. Your content will be fingerprinted and stored on IPFS.
        </Accordion>
        <Accordion title="How are royalties distributed?">
          Smart contracts handle automatic royalty payouts when content is reused.
        </Accordion>
      </div>
    </>
  );
}
