import React from 'react';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import '../styles/pages/Trending.css';

export default function Trending() {
  const trending = [
    { title: 'Top Song', description: '120 reuses' },
    { title: 'Hit Short', description: '80 reuses' },
  ];

  return (
    <>
    
      <div className="page trending">
        <h1>Trending Content</h1>
        {trending.map((item, i) => (
          <Card key={i} title={item.title} description={item.description} />
        ))}
      </div>
    </>
  );
}
