import React, { useState, useEffect, useRef } from 'react';
import { Gift, Heart } from 'lucide-react';

const GiftBox = ({ onOpenComplete }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);

  // Triggered when gift is clicked
  const handleOpen = () => {
    if (isOpen) return;
    setIsOpen(true);
    
    // Play a gentle pop/surprise sound if they want (or just visual)
    setTimeout(() => {
      setShowLetter(true);
      if (onOpenComplete) onOpenComplete();
      triggerConfetti();
    }, 1000); // Wait for lid animation
  };

  // Canvas particle confetti generator
  const triggerConfetti = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const colors = ['#ff6b8b', '#ff8da1', '#c084fc', '#e9d5ff', '#ffd166', '#4cc9f0'];

    // Spawn 150 particles
    for (let i = 0; i < 120; i++) {
      particles.push({
        x: canvas.width / 2 + (Math.random() * 60 - 30),
        y: canvas.height / 2 + (Math.random() * 60 - 30),
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.8) * 18 - 5, // shoot upwards
        size: Math.random() * 8 + 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        shape: Math.random() > 0.4 ? 'circle' : (Math.random() > 0.5 ? 'heart' : 'rect'),
        opacity: 1,
        gravity: 0.35,
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;

      particles.forEach((p) => {
        if (p.opacity <= 0) return;
        alive = true;

        p.vy += p.gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.opacity -= 0.008;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);

        if (p.shape === 'circle') {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.shape === 'rect') {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size / 2);
        } else {
          // Draw heart shape
          ctx.beginPath();
          ctx.moveTo(0, p.size / 4);
          ctx.bezierCurveTo(0, 0, -p.size / 2, 0, -p.size / 2, p.size / 2);
          ctx.bezierCurveTo(-p.size / 2, p.size * 0.8, 0, p.size * 1.1, 0, p.size * 1.2);
          ctx.bezierCurveTo(0, p.size * 1.1, p.size / 2, p.size * 0.8, p.size / 2, p.size / 2);
          ctx.bezierCurveTo(p.size / 2, 0, 0, 0, 0, p.size / 4);
          ctx.fill();
        }
        ctx.restore();
      });

      if (alive) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    animate();
  };

  // Handle canvas resizing
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
      }
    };
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
    };
  }, []);

  return (
    <div className="gift-section-wrapper" id="surprise-gift">
      <canvas ref={canvasRef} className="gift-confetti-canvas" />

      {!showLetter ? (
        <div className="gift-prompt-container">
          <h2 className="gift-prompt-title">Ek Surprise Hai... 🎁</h2>
          <p className="gift-prompt-subtitle">Click kar na, bestie! 👀❤️</p>
          
          <div className={`gift-box-container ${isOpen ? 'box-opening' : ''}`} onClick={handleOpen}>
            {/* Gift Lid */}
            <div className="gift-lid">
              <div className="gift-lid-ribbon-vertical" />
              <div className="gift-lid-ribbon-horizontal" />
              <div className="gift-lid-bow">
                <div className="bow-loop-left" />
                <div className="bow-loop-right" />
              </div>
            </div>
            {/* Gift Body */}
            <div className="gift-body">
              <div className="gift-body-ribbon-vertical" />
              <div className="gift-body-ribbon-horizontal" />
              <div className="gift-click-text">
                <Gift size={20} className="animate-wiggle" />
                <span>Click Kar! 👀</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Heartfelt Birthday Message Letter */
        <div className="romantic-letter-container glass-panel">
          <div className="letter-header">
            <span className="letter-stamp">
              <Heart size={20} fill="#f43f5e" color="#f43f5e" />
            </span>
            <h2 className="letter-title" style={{ fontSize: '1.4rem', fontFamily: 'Quicksand, sans-serif', fontWeight: 'bold' }}>
              Okay bestie... ab emotional hone ki permission hai. 🥹❤️
            </h2>
          </div>

          <div className="letter-body">
            <p className="salutation">Dearest Anshu, ❤️</p>
            
            <p className="paragraph">
              Pata nahi kaise, but itne saalon mein tu sirf meri best friend nahi rahi...
              tu meri safe place, meri gossip partner, meri unpaid therapist,
              aur meri life ki permanent bakchodi partner ban gayi. 😂❤️
            </p>
            
            <p className="paragraph">
              Har random conversation, har stupid joke,
              har ‘5 minute mein mil’ jo actually 1 hour hota hai...
              sab kuch somehow ek memory ban gaya.
            </p>
            
            <p className="paragraph">
              Aur honestly? I wouldn't trade this pagalpan for anything. 🫶
            </p>

            <p className="paragraph" style={{ marginTop: '20px', fontWeight: '700' }}>
              Thank you for being there. Har baar. Har situation mein. Even when I didn't say I needed you.
            </p>

            <p className="paragraph">
              Tu genuinely meri life ke un logon mein se hai jinke hone se life thodi aur beautiful lagti hai.
            </p>

            <p className="paragraph">
              Bas aise hi rehna — thodi pagal, thodi annoying, but meri favourite person. ❤️
            </p>
            
            <p className="valediction">With all my love and chaos,</p>
            <p className="signature">Tera Bestie 💖</p>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .gift-section-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          min-height: 70vh;
          width: 100%;
          position: relative;
          padding: 40px 20px;
        }

        .gift-confetti-canvas {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          pointer-events: none;
          z-index: 99;
        }

        .gift-prompt-container {
          text-align: center;
          animation: fadeIn 1s ease-out;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .gift-prompt-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .gift-prompt-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
          margin-bottom: 40px;
        }

        /* 3D Gift Box Styling */
        .gift-box-container {
          position: relative;
          width: 180px;
          height: 180px;
          cursor: pointer;
          transform-style: preserve-3d;
          transition: transform 0.3s ease;
        }

        .gift-box-container:hover {
          transform: scale(1.05) rotate(2deg);
        }

        .gift-lid {
          position: absolute;
          top: 0;
          left: -10px;
          width: 200px;
          height: 40px;
          background: linear-gradient(135deg, #fb7185, #f43f5e);
          border-radius: 6px;
          z-index: 2;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
          transition: transform 0.8s cubic-bezier(0.68, -0.6, 0.32, 1.6);
        }

        .gift-lid-ribbon-vertical, 
        .gift-body-ribbon-vertical {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          width: 32px;
          height: 100%;
          background: linear-gradient(135deg, #ffd166, #ffb703);
        }

        .gift-lid-ribbon-horizontal,
        .gift-body-ribbon-horizontal {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          width: 100%;
          height: 10px;
          background: linear-gradient(135deg, #ffd166, #ffb703);
        }
        
        .gift-lid-ribbon-horizontal {
          height: 8px;
        }

        .gift-lid-bow {
          position: absolute;
          top: -24px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 30px;
          z-index: 3;
        }

        .bow-loop-left, .bow-loop-right {
          position: absolute;
          width: 30px;
          height: 24px;
          border: 6px solid #ffd166;
          border-radius: 50% 50% 0 50%;
          transform-origin: bottom right;
        }

        .bow-loop-left {
          left: 2px;
          transform: rotate(-15deg);
        }

        .bow-loop-right {
          right: 2px;
          border-radius: 50% 50% 50% 0;
          transform: scaleX(-1) rotate(-15deg);
        }

        .gift-body {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 180px;
          height: 145px;
          background: linear-gradient(135deg, #fda4af, #f43f5e);
          border-radius: 0 0 10px 10px;
          box-shadow: 0 10px 25px rgba(244, 63, 94, 0.2);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gift-click-text {
          position: relative;
          z-index: 4;
          background: rgba(255, 255, 255, 0.9);
          padding: 8px 16px;
          border-radius: 20px;
          display: flex;
          align-items: center;
          gap: 6px;
          color: #e11d48;
          font-weight: 700;
          font-size: 0.95rem;
          box-shadow: 0 4px 10px rgba(0,0,0,0.1);
        }

        /* Open animations */
        .box-opening .gift-lid {
          transform: translateY(-160px) rotate(20deg) scale(0.9);
          opacity: 0;
        }

        /* Romantic Letter Card styling */
        .romantic-letter-container {
          max-width: 600px;
          width: 100%;
          animation: slideUp 0.8s cubic-bezier(0.165, 0.84, 0.44, 1) forwards;
          position: relative;
          border-radius: 20px;
          box-shadow: 0 20px 45px rgba(244, 63, 94, 0.12);
          background: rgba(255, 255, 255, 0.85);
          border: 1px solid rgba(255, 255, 255, 0.9);
          padding: 45px 35px;
          display: flex;
          flex-direction: column;
        }

        .letter-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px dashed #fca5a5;
          padding-bottom: 15px;
          margin-bottom: 25px;
        }

        .letter-title {
          font-size: 2.2rem;
          color: hsl(343, 90%, 55%);
          line-height: 1.1;
        }

        .letter-stamp {
          width: 44px;
          height: 44px;
          border: 2px solid #fecdd3;
          background: #ffe4e6;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          transform: rotate(5deg);
          box-shadow: 3px 3px 8px rgba(0,0,0,0.05);
        }

        .letter-body {
          color: hsl(343, 40%, 25%);
          line-height: 1.7;
          font-size: 1.05rem;
          font-weight: 500;
        }

        .salutation {
          font-size: 1.4rem;
          font-family: 'Dancing Script', cursive;
          font-weight: 700;
          color: hsl(343, 90%, 55%);
          margin-bottom: 12px;
        }

        .paragraph {
          margin-bottom: 16px;
          text-indent: 12px;
        }

        .valediction {
          margin-top: 30px;
          font-style: italic;
          color: hsl(343, 20%, 45%);
        }

        .signature {
          font-size: 1.8rem;
          font-family: 'Dancing Script', cursive;
          font-weight: 700;
          color: hsl(343, 90%, 55%);
          margin-top: 5px;
          text-align: right;
        }

        @media (max-width: 500px) {
          .romantic-letter-container {
            padding: 30px 20px;
          }
          .letter-title {
            font-size: 1.8rem;
          }
          .gift-prompt-title {
            font-size: 2.2rem;
          }
        }
      `}} />
    </div>
  );
};

export default GiftBox;
