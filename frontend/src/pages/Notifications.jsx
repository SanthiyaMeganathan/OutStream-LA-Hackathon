import React from 'react';
import Navbar from '../components/Navbar';
import Notification from '../components/Notification';
import '../styles/pages/Notifications.css';

export default function Notifications() {
  const messages = [
    { message: 'Your content was reused!', type: 'info' },
    { message: 'Royalty received: 0.05 ETH', type: 'success' },
  ];

  return (
    <>
      
      <div className="page notifications">
        <h1>Notifications</h1>
        {messages.map((n, i) => (
          <Notification key={i} message={n.message} type={n.type} />
        ))}
      </div>
    </>
  );
}
