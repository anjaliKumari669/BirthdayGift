import React from 'react';
import { Calendar, Heart, Coffee, MapPin, Sparkles } from 'lucide-react';

const Timeline = () => {
  // -------------------------------------------------------------
  // CUSTOMIZATION TIPS:
  // 1. Edit the date, title, description, and icon below to fit your memory milestones.
  // 2. You can add or remove objects from this array.
  // -------------------------------------------------------------
  const milestones = [
    {
      id: 1,
      date: "September 14, 2023",
      title: "The First Time We Met... 🌟",
      desc: "It started with a simple conversation, but I felt an instant spark. I didn't know then that you'd become my entire world, but my heart had a feeling.",
      icon: <Coffee className="timeline-icon-svg" />,
      color: "hsl(343, 100%, 75%)",
    },
    {
      id: 2,
      date: "November 08, 2023",
      title: "Our Very First Date ☕",
      desc: "Nervous laughter, sharing favorite stories, and looking into your eyes for the first time. I didn't want the night to end, and I fell a little bit in love.",
      icon: <Calendar className="timeline-icon-svg" />,
      color: "hsl(270, 70%, 75%)",
    },
    {
      id: 3,
      date: "April 24, 2024",
      title: "Our First Getaway 🌅",
      desc: "Getting lost together, watching the sunset paint the sky, and realizing that home isn't a place—it's simply being wherever you are.",
      icon: <MapPin className="timeline-icon-svg" />,
      color: "hsl(343, 90%, 65%)",
    },
    {
      id: 4,
      date: "Today & Beyond",
      title: "Celebrating You! 🎂❤️",
      desc: "Today is all about you. I want to celebrate the beautiful, incredible soul that you are, and look forward to creating a thousand more memories together.",
      icon: <Sparkles className="timeline-icon-svg" />,
      color: "hsl(270, 80%, 60%)",
    },
  ];

  return (
    <div className="timeline-section-container" id="our-story">
      <div className="timeline-header">
        <h2 className="timeline-title">Our Sweet Journey 🌸</h2>
        <p className="timeline-subtitle">A small timeline of the beautiful moments we've shared together</p>
      </div>

      <div className="timeline-wrapper">
        {/* The central spine line */}
        <div className="timeline-line" />

        {milestones.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div key={item.id} className={`timeline-item ${isEven ? 'left-aligned' : 'right-aligned'}`}>
              {/* Node indicator */}
              <div className="timeline-node" style={{ backgroundColor: item.color }}>
                {item.icon}
              </div>

              {/* Card content */}
              <div className="timeline-content-card glass-panel">
                <span className="timeline-card-date" style={{ color: item.color }}>
                  {item.date}
                </span>
                <h3 className="timeline-card-title">{item.title}</h3>
                <p className="timeline-card-desc">{item.desc}</p>
                <div className="card-heart-tag">
                  <Heart size={14} fill={item.color} color={item.color} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        .timeline-section-container {
          padding: 80px 20px;
          position: relative;
          width: 100%;
          max-width: 1000px;
          margin: 0 auto;
        }

        .timeline-header {
          text-align: center;
          margin-bottom: 60px;
        }

        .timeline-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .timeline-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
        }

        /* Timeline spine and spacing */
        .timeline-wrapper {
          position: relative;
          padding: 20px 0;
          display: flex;
          flex-direction: column;
          gap: 40px;
        }

        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 3px;
          background: linear-gradient(to bottom, 
            hsl(343, 100%, 85%), 
            hsl(270, 70%, 80%), 
            hsl(343, 100%, 85%)
          );
          transform: translateX(-50%);
          border-radius: 4px;
        }

        .timeline-item {
          position: relative;
          display: flex;
          width: 100%;
        }

        /* Card alignments */
        .left-aligned {
          justify-content: flex-start;
        }
        
        .right-aligned {
          justify-content: flex-end;
        }

        .timeline-content-card {
          width: 44%;
          position: relative;
          padding: 24px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.65);
          box-shadow: 0 10px 25px rgba(244, 63, 94, 0.05);
          transform: translateY(15px);
          opacity: 0.9;
          animation: slideUp 0.6s ease-out forwards;
        }

        .timeline-content-card:hover {
          transform: translateY(-5px) scale(1.02);
          background: rgba(255, 255, 255, 0.85);
          opacity: 1;
        }

        /* Node decoration on spine */
        .timeline-node {
          position: absolute;
          left: 50%;
          top: 30px;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 4px solid white;
          transform: translate(-50%, -50%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
          z-index: 5;
          transition: transform 0.3s ease;
        }

        .timeline-item:hover .timeline-node {
          transform: translate(-50%, -50%) scale(1.15) rotate(5deg);
        }

        .timeline-icon-svg {
          width: 18px;
          height: 18px;
        }

        .timeline-card-date {
          display: inline-block;
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 6px;
        }

        .timeline-card-title {
          font-size: 1.4rem;
          color: hsl(343, 40%, 25%);
          margin-bottom: 10px;
        }

        .timeline-card-desc {
          font-size: 0.95rem;
          line-height: 1.6;
          color: hsl(343, 20%, 40%);
        }

        .card-heart-tag {
          position: absolute;
          bottom: 12px;
          right: 16px;
          opacity: 0.5;
        }

        /* Arrow hooks matching direction */
        .timeline-content-card::after {
          content: '';
          position: absolute;
          top: 25px;
          width: 0;
          height: 0;
          border-style: solid;
        }

        .left-aligned .timeline-content-card::after {
          right: -10px;
          border-width: 10px 0 10px 10px;
          border-color: transparent transparent transparent var(--glass-border);
        }

        .right-aligned .timeline-content-card::after {
          left: -10px;
          border-width: 10px 10px 10px 0;
          border-color: transparent var(--glass-border) transparent transparent;
        }

        /* Responsive styling for small screens */
        @media (max-width: 768px) {
          .timeline-line {
            left: 24px;
          }

          .timeline-node {
            left: 24px;
          }

          .timeline-item {
            justify-content: flex-end;
            padding-left: 55px;
          }

          .timeline-content-card {
            width: 100%;
          }

          .left-aligned .timeline-content-card::after,
          .right-aligned .timeline-content-card::after {
            left: -10px;
            right: auto;
            border-width: 10px 10px 10px 0;
            border-color: transparent var(--glass-border) transparent transparent;
          }
        }
      `}} />
    </div>
  );
};

export default Timeline;
