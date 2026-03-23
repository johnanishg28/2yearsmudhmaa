import React, { useEffect, useState } from 'react';

const HeartAnimation = () => {
  const [hearts, setHearts] = useState([]);

  useEffect(() => {
    // Generate hearts
    const newHearts = Array.from({ length: 30 }).map((_, i) => {
      const size = Math.random() * 20 + 20; // 20px to 40px
      const left = Math.random() * 100; // 0% to 100%
      const animationDuration = Math.random() * 10 + 10; // 10s to 20s
      const animationDelay = Math.random() * 10; // 0s to 10s
      const color = Math.random() > 0.5 ? '#0ea5e9' : '#10b981'; // Blue or Green

      return {
        id: i,
        size,
        left,
        animationDuration,
        animationDelay,
        color,
      };
    });

    setHearts(newHearts);
  }, []);

  return (
    <div className="hearts-container">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="heart"
          style={{
            left: `${heart.left}%`,
            width: `${heart.size}px`,
            height: `${heart.size}px`,
            color: heart.color,
            animationDuration: `${heart.animationDuration}s`,
            animationDelay: `${heart.animationDelay}s`,
          }}
        >
          <svg viewBox="0 0 32 29.6">
            <path d="M23.6,0c-3.4,0-6.3,2.7-7.6,5.6C14.7,2.7,11.8,0,8.4,0C3.8,0,0,3.8,0,8.4c0,9.4,9.5,11.9,16,21.2
            c6.1-9.3,16-12.1,16-21.2C32,3.8,28.2,0,23.6,0z"/>
          </svg>
        </div>
      ))}
    </div>
  );
};

export default HeartAnimation;
