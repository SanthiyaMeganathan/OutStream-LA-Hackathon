import React, { useState } from 'react';
import '../styles/components/Carousel.css';

export default function Carousel({ items = [] }) {
  const [index, setIndex] = useState(0);

  const next = () => setIndex((prev) => (prev + 1) % items.length);
  const prev = () => setIndex((prev) => (prev - 1 + items.length) % items.length);

  if (!items.length) return <p>No items to display</p>;

  return (
    <div className="carousel">
      <button onClick={prev} className="carousel-btn">◀</button>
      <div className="carousel-item">{items[index]}</div>
      <button onClick={next} className="carousel-btn">▶</button>
    </div>
  );
}
