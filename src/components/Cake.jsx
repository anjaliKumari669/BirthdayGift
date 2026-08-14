import React, { useState } from 'react';
import { Sparkles, Heart } from 'lucide-react';

const Cake = () => {
  const [candles, setCandles] = useState([
    { id: 1, lit: true, offsetLeft: '35%' },
    { id: 2, lit: true, offsetLeft: '50%' },
    { id: 3, lit: true, offsetLeft: '65%' },
  ]);
  const [wished, setWished] = useState(false);

  const toggleCandle = (id) => {
    setCandles(prev => {
      const updated = prev.map(c => c.id === id ? { ...c, lit: !c.lit } : c);
      // Check if all are blown out
      const allBlownOut = updated.every(c => !c.lit);
      if (allBlownOut) {
        setWished(true);
      }
      return updated;
    });
  };

  const blowAllCandles = () => {
    setCandles(prev => prev.map(c => ({ ...c, lit: false })));
    setWished(true);
  };

  const relightCandles = () => {
    setCandles(prev => prev.map(c => ({ ...c, lit: true })));
    setWished(false);
  };

  return (
    <div className="cake-section-container" id="birthday-cake">
      <div className="cake-header">
        <h2 className="cake-title">Make a Birthday Wish 🎂</h2>
        <p className="cake-subtitle">Click the candles to blow them out, or use the button below!</p>
      </div>

      <div className="cake-interactive-area">
        {/* The Animated Cake */}
        <div className="cake-wrapper">
          <div className="cake-stand" />
          
          <div className="cake-plate" />
          
          <div className="cake-body">
            {/* Bottom Layer */}
            <div className="cake-layer cake-layer-bottom">
              <div className="icing-drips" />
              <div className="cake-filling" />
            </div>

            {/* Middle Layer */}
            <div className="cake-layer cake-layer-middle">
              <div className="icing-drips" />
              <div className="cake-filling" />
            </div>

            {/* Top Layer */}
            <div className="cake-layer cake-layer-top">
              <div className="icing-drips" />
              <div className="cake-filling" />
              
              {/* Decorative Strawberries/Toppings */}
              <div className="cake-toppings">
                <span className="topping berry-1"><Heart size={8} fill="#f43f5e" color="#f43f5e" /></span>
                <span className="topping berry-2"><Heart size={8} fill="#f43f5e" color="#f43f5e" /></span>
                <span className="topping berry-3"><Heart size={8} fill="#f43f5e" color="#f43f5e" /></span>
                <span className="topping berry-4"><Heart size={8} fill="#f43f5e" color="#f43f5e" /></span>
              </div>
            </div>

            {/* Interactive Candles */}
            {candles.map((candle) => (
              <div
                key={candle.id}
                className={`candle ${candle.lit ? 'lit' : 'blown-out'}`}
                style={{ left: candle.offsetLeft }}
                onClick={() => toggleCandle(candle.id)}
              >
                {candle.lit && (
                  <div className="flame-wrapper">
                    <div className="flame-glow" />
                    <div className="flame-core" />
                  </div>
                )}
                {!candle.lit && <div className="smoke-puff" />}
                <div className="candle-body" />
              </div>
            ))}
          </div>
        </div>

        {/* Wish box revealed when all candles are blown out */}
        <div className={`wish-box glass-panel ${wished ? 'visible' : ''}`}>
          <Sparkles className="wish-icon animate-pulse-slow" color="#eab308" fill="#fef08a" size={32} />
          <h3>Make a Wish! 🌟</h3>
          <p>
            "May all your beautiful dreams, hopes, and wishes come true this year. You deserve all the happiness in the world!" ❤️
          </p>
          <button className="btn btn-secondary relight-btn" onClick={relightCandles}>
            Relight Candles 🕯️
          </button>
        </div>
      </div>

      <div className="cake-actions">
        {!wished ? (
          <button className="btn btn-primary blow-btn animate-pulse-slow" onClick={blowAllCandles}>
            Blow Out All Candles 💨
          </button>
        ) : (
          <div className="cake-message-banner">
            ✨ Sweet wish captured in the stars! ✨
          </div>
        )}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .cake-section-container {
          padding: 80px 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          background: radial-gradient(circle at center, rgba(255, 228, 230, 0.4) 0%, transparent 70%);
          width: 100%;
        }

        .cake-header {
          text-align: center;
          margin-bottom: 50px;
        }

        .cake-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .cake-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
        }

        .cake-interactive-area {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          max-width: 600px;
          min-height: 400px;
        }

        /* Cake Wrapper */
        .cake-wrapper {
          position: relative;
          width: 320px;
          height: 240px;
          margin-top: 60px;
          margin-bottom: 20px;
        }

        .cake-stand {
          position: absolute;
          bottom: -15px;
          left: 50%;
          transform: translateX(-50%);
          width: 120px;
          height: 25px;
          background: linear-gradient(to right, #e2e8f0, #cbd5e1);
          border-radius: 4px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .cake-stand::after {
          content: '';
          position: absolute;
          top: -30px;
          left: 50%;
          transform: translateX(-50%);
          width: 40px;
          height: 30px;
          background: #e2e8f0;
        }

        .cake-plate {
          position: absolute;
          bottom: -5px;
          left: 50%;
          transform: translateX(-50%);
          width: 340px;
          height: 14px;
          background: linear-gradient(135deg, #ffffff, #f1f5f9);
          border-radius: 50% / 50%;
          z-index: 1;
          box-shadow: 0 8px 16px rgba(0,0,0,0.06);
          border: 1px solid rgba(255,255,255,0.8);
        }

        .cake-body {
          position: absolute;
          width: 100%;
          height: 100%;
          bottom: 0;
          z-index: 2;
        }

        /* Layers styling */
        .cake-layer {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          border-radius: 50% / 20%;
          box-shadow: inset 0 -5px 10px rgba(0,0,0,0.05);
        }

        .cake-layer-bottom {
          bottom: 0;
          width: 300px;
          height: 80px;
          background: #f472b6; /* Primary pink base */
          border: 1px solid #f06292;
          z-index: 2;
        }

        .cake-layer-middle {
          bottom: 45px;
          width: 250px;
          height: 70px;
          background: #c084fc; /* Purple layer */
          border: 1px solid #a855f7;
          z-index: 3;
        }

        .cake-layer-top {
          bottom: 85px;
          width: 200px;
          height: 65px;
          background: #fbcfe8; /* Soft pink top */
          border: 1px solid #f472b6;
          z-index: 4;
        }

        /* Icing drips effect */
        .icing-drips {
          position: absolute;
          top: 10px;
          left: 10%;
          width: 80%;
          height: 15px;
          background: #ffffff;
          border-radius: 20px;
          opacity: 0.85;
          box-shadow: 0 4px 6px rgba(0,0,0,0.03);
        }

        .icing-drips::before {
          content: '';
          position: absolute;
          top: 0;
          left: 15px;
          width: 12px;
          height: 25px;
          background: #ffffff;
          border-radius: 0 0 10px 10px;
        }

        .icing-drips::after {
          content: '';
          position: absolute;
          top: 0;
          right: 30px;
          width: 15px;
          height: 20px;
          background: #ffffff;
          border-radius: 0 0 10px 10px;
        }

        .cake-filling {
          position: absolute;
          top: 45%;
          width: 100%;
          height: 8px;
          background: #fffbeb;
          opacity: 0.9;
        }

        .cake-toppings {
          position: absolute;
          top: -2px;
          width: 100%;
          height: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
        }

        .topping {
          display: inline-block;
          animation: floatBubble 4s ease-in-out infinite alternate;
        }

        .berry-1 { animation-delay: 0s; }
        .berry-2 { animation-delay: -1s; }
        .berry-3 { animation-delay: -2s; }
        .berry-4 { animation-delay: -3s; }

        /* Candle styling */
        .candle {
          position: absolute;
          width: 10px;
          height: 45px;
          bottom: 125px; /* sit on top layer */
          cursor: pointer;
          z-index: 5;
          transition: transform 0.2s ease;
        }

        .candle:hover {
          transform: scale(1.08);
        }

        .candle-body {
          width: 100%;
          height: 100%;
          background: linear-gradient(to right, #ffd166 50%, #ffb703 50%);
          background-size: 8px 100%;
          border-radius: 4px;
          box-shadow: 0 3px 5px rgba(0,0,0,0.1);
        }

        /* Candle Flame */
        .flame-wrapper {
          position: absolute;
          top: -18px;
          left: 50%;
          transform: translateX(-50%);
          width: 12px;
          height: 20px;
          transform-origin: bottom center;
          animation: wiggle 0.6s ease-in-out infinite alternate;
        }

        .flame-glow {
          position: absolute;
          width: 24px;
          height: 24px;
          background: rgba(239, 68, 68, 0.25);
          border-radius: 50%;
          top: -6px;
          left: -6px;
          filter: blur(4px);
          animation: pulse 1s infinite alternate;
        }

        .flame-core {
          width: 10px;
          height: 16px;
          background: linear-gradient(to top, #ff3d00, #ffb700, #ffeb3b);
          border-radius: 50% 50% 20% 20% / 60% 60% 40% 40%;
          box-shadow: 0 0 10px rgba(255, 183, 0, 0.8);
        }

        /* Candle smoke puff animation */
        .smoke-puff {
          position: absolute;
          top: -15px;
          left: 50%;
          transform: translateX(-50%) scale(0.1);
          width: 15px;
          height: 15px;
          background: #cbd5e1;
          border-radius: 50%;
          opacity: 0.8;
          animation: smokePuffAnim 0.6s ease-out forwards;
          pointer-events: none;
        }

        @keyframes smokePuffAnim {
          0% { transform: translateX(-50%) scale(0.1); opacity: 0.8; }
          50% { transform: translateX(-60%) translateY(-15px) scale(1); opacity: 0.5; filter: blur(1px); }
          100% { transform: translateX(-40%) translateY(-30px) scale(1.4); opacity: 0; filter: blur(3px); }
        }

        /* Wish reveal box container */
        .wish-box {
          position: absolute;
          top: 15px;
          max-width: 320px;
          padding: 24px;
          text-align: center;
          border-radius: 16px;
          box-shadow: 0 15px 40px rgba(244, 63, 94, 0.15);
          opacity: 0;
          pointer-events: none;
          transform: scale(0.9);
          transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          background: rgba(255, 255, 255, 0.9);
          z-index: 10;
        }

        .wish-box.visible {
          opacity: 1;
          pointer-events: auto;
          transform: scale(1);
        }

        .wish-icon {
          margin-bottom: 12px;
        }

        .wish-box h3 {
          font-size: 1.6rem;
          color: hsl(343, 90%, 55%);
          margin-bottom: 8px;
        }

        .wish-box p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: hsl(343, 40%, 25%);
          margin-bottom: 18px;
          font-style: italic;
        }

        .relight-btn {
          font-size: 0.9rem;
          padding: 8px 16px;
          box-shadow: none;
        }

        /* Cake actions */
        .cake-actions {
          margin-top: 30px;
          min-height: 50px;
        }

        .blow-btn {
          font-size: 1.1rem;
          border: none;
        }

        .cake-message-banner {
          background: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
          padding: 10px 24px;
          border-radius: 50px;
          font-weight: 700;
          animation: slideUp 0.4s ease-out;
        }

        @media (max-width: 480px) {
          .cake-wrapper {
            transform: scale(0.85);
            margin-top: 20px;
          }
          .cake-interactive-area {
            min-height: 320px;
          }
          .cake-title {
            font-size: 2.2rem;
          }
        }
      `}} />
    </div>
  );
};

export default Cake;
