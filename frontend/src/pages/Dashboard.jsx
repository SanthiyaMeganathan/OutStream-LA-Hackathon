import React from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import '../styles/pages/Dashboard.css';

export default function Dashboard() {
  const mockData = [
    { title: 'Song 1', description: 'NFT Minted' },
    { title: 'Short Film', description: 'In Processing' },
  ];

  return (
    <>
   
      <div className="page dashboard">
        <h1>My Dashboard</h1>
        <div className="card-grid">
          {mockData.map((c, i) => (
            <Card key={i} title={c.title} description={c.description} />
          ))}
        </div>
      </div>
    </>
  );
}
