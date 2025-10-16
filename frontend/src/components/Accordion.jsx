import React, { useState } from 'react';
import '../styles/components/Accordion.css';

export default function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <h3>{title}</h3>
        <span>{open ? '−' : '+'}</span>
      </div>
      {open && <div className="accordion-body">{children}</div>}
    </div>
  );
}
