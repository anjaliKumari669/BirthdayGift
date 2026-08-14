import React, { useEffect, useState } from 'react';

const FloatingHearts = () => {
  const [elements, setElements] = useState([]);

  useEffect(() => {
    const types = ['heart', 'balloon', 'sparkle', 'mini-heart'];
    const colors = [
      '#ff8da1', // Primary Pink
      '#c084fc', // Lavender
      '#fda4af', // Rose 300
      '#f472b6', // Pink 400
      '#e9d5ff', // Purple 200
      '#ffffff', // Sparkle White
    ];

    const generated = Array.from({ length: 30 }).map((_, index) => {
      const type = types[Math.floor(Math.random() * types.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const left = Math.random() * 100; // 0% to 100%
      const size = Math.random() * (type === 'balloon' ? 25 : 15) + (type === 'balloon' ? 25 : 12); // Balloon: 25-50px, others: 12-27px
      const duration = Math.random() * 12 + 10; // 10s to 22s
      const delay = Math.random() * -20; // negative delay so they are already floating on load!

      return {
        id: index,
        type,
        color,
        left: `${left}%`,
        size: `${size}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
      };
    });

    setElements(generated);
  }, []);

  return (
    <div className="floating-container">
      {elements.map((el) => {
        if (el.type === 'heart' || el.type === 'mini-heart') {
          return (
            <svg
              key={el.id}
              className="floating-item"
              style={{
                left: el.left,
                width: el.size,
                height: el.size,
                animationDuration: el.animationDuration,
                animationDelay: el.animationDelay,
                fill: el.color,
              }}
              viewBox="0 0 24 24"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          );
        } else if (el.type === 'balloon') {
          return (
            <div
              key={el.id}
              className="floating-item balloon-item"
              style={{
                left: el.left,
                width: el.size,
                height: `calc(${el.size} * 1.3)`,
                animationDuration: el.animationDuration,
                animationDelay: el.animationDelay,
                backgroundColor: el.color,
                borderRadius: '50% 50% 50% 50% / 40% 40% 60% 60%',
              }}
            >
              <div className="balloon-knot" style={{ borderBottomColor: el.color }} />
              <div className="balloon-string" />
            </div>
          );
        } else {
          // Sparkle
          return (
            <svg
              key={el.id}
              className="floating-item"
              style={{
                left: el.left,
                width: el.size,
                height: el.size,
                animationDuration: el.animationDuration,
                animationDelay: el.animationDelay,
                fill: el.color,
              }}
              viewBox="0 0 24 24"
            >
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
          );
        }
      })}

      <style dangerouslySetInnerHTML={{ __html: `
        .floating-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .floating-item {
          position: absolute;
          bottom: -80px;
          opacity: 0;
          animation: float linear infinite;
        }

        .balloon-item {
          box-shadow: inset -5px -5px 15px rgba(0,0,0,0.1), 3px 10px 20px rgba(0,0,0,0.05);
        }

        .balloon-knot {
          position: absolute;
          bottom: -4px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 5px solid transparent;
          border-right: 5px solid transparent;
          border-bottom: 6px solid;
        }

        .balloon-string {
          position: absolute;
          bottom: -24px;
          left: 50%;
          width: 1.5px;
          height: 20px;
          background-color: rgba(0,0,0,0.15);
          transform-origin: top center;
          transform: rotate(2deg);
        }
      `}} />
    </div>
  );
};

export default FloatingHearts;
