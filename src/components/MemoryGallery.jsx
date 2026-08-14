import React, { useState, useEffect, useRef } from 'react';
import { Camera, X, Heart, ChevronLeft, ChevronRight } from 'lucide-react';

const MemoryGallery = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);

  // -------------------------------------------------------------
  // CUSTOMIZATION TIPS:
  // 1. Swap titles and captions below to reflect your personal stories.
  // 2. These use localized public folder images (img1.jpeg to img6.jpeg).
  // -------------------------------------------------------------
  const photos = [
    {
      id: 1,
      url: "/img1.jpeg",
      title: "POV: Acting Normal 💀",
      date: "Every Single Time",
      caption: "POV: Hum normal behave karne ki acting kar rahe the. 😂",
    },
    {
      id: 2,
      url: "/img2.jpeg",
      title: "Top Secret Stories 🤫",
      date: "Classified Info",
      caption: "Ek photo, hazaar stories. Aur 999 stories aisi hain jo ghar walon ko nahi pata chalni chahiye. 💀",
    },
    {
      id: 3,
      url: "/img3.jpeg",
      title: "3-Hour Phone Calls 📞",
      date: "'Sun ek baat bata'",
      caption: "Those random conversations that started with ‘sun ek baat bata’ and ended after 3 hours. 😭",
    },
    {
      id: 4,
      url: "/img4.jpeg",
      title: "Blurry but Gold ✨",
      date: "Core Memory",
      caption: "Some memories are blurry... but the laughter is crystal clear. ❤️",
    },
    {
      id: 5,
      url: "/img5.jpeg",
      title: "Zero Logic Crew 🤡",
      date: "Unlimited Drama",
      caption: "Hum dono together = zero logic, unlimited entertainment. 🤡",
    },
    {
      id: 6,
      url: "/img6.jpeg",
      title: "Core Memory 🔓❤️",
      date: "Locking It In",
      caption: "Core memory unlocked 🔓❤️",
      objectPosition: "center 15%",
    },
  ];

  const total = photos.length;

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Autoplay Logic
  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 3500);
    return () => clearInterval(timer);
  }, [autoplay, activeIndex]);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleCardClick = (index) => {
    if (activeIndex === index) {
      setSelectedPhoto(photos[index]);
    } else {
      setActiveIndex(index);
    }
  };

  // Swipe / Drag Gesture Refs & Handlers
  const dragStart = useRef(null);
  const dragEnd = useRef(null);
  const isDragging = useRef(false);

  const handleTouchStart = (e) => {
    dragEnd.current = null;
    dragStart.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    dragEnd.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!dragStart.current || !dragEnd.current) return;
    const distance = dragStart.current - dragEnd.current;
    const minDistance = 50;
    if (distance > minDistance) {
      nextSlide();
    } else if (distance < -minDistance) {
      prevSlide();
    }
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    dragStart.current = e.clientX;
    dragEnd.current = null;
  };

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    dragEnd.current = e.clientX;
  };

  const handleMouseUp = () => {
    if (!isDragging.current) return;
    isDragging.current = false;
    if (!dragStart.current || !dragEnd.current) return;
    const distance = dragStart.current - dragEnd.current;
    const minDistance = 50;
    if (distance > minDistance) {
      nextSlide();
    } else if (distance < -minDistance) {
      prevSlide();
    }
  };

  const getCardStyle = (index) => {
    let diff = index - activeIndex;

    // Wrap around for circular slider
    const half = Math.floor(total / 2);
    if (diff > half) diff -= total;
    if (diff < -half) diff += total;

    const absDiff = Math.abs(diff);

    // Spacing adapts dynamically to window width
    const spacing = windowWidth < 640 ? 120 : (windowWidth < 1024 ? 200 : 260);

    const translateX = diff * spacing;
    const scale = diff === 0 ? 1.25 : 0.85 - (absDiff - 1) * 0.1;
    const rotateY = diff * -20;
    const opacity = diff === 0 ? 1 : 0.65 - (absDiff - 1) * 0.25;
    const zIndex = 10 - absDiff;

    if (absDiff > 2) {
      return {
        transform: `translate(-50%, -50%) translateX(${translateX}px) scale(0.6) rotateY(${rotateY}deg)`,
        opacity: 0,
        zIndex: 0,
        pointerEvents: 'none',
      };
    }

    return {
      transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
      zIndex,
      opacity,
    };
  };

  return (
    <div className="gallery-section-container" id="our-memories">
      <div className="gallery-header">
        <h2 className="gallery-title">Hamari Kuch Iconic Memories 📸</h2>
        <p className="gallery-subtitle">A horizontal journey through our chaotic but beautiful friendship milestones</p>
      </div>

      {/* 3D Carousel container */}
      <div 
        className="carousel-outer-wrapper"
        onMouseEnter={() => setAutoplay(false)}
        onMouseLeave={() => setAutoplay(true)}
      >
        <button 
          className="carousel-nav-btn prev-btn" 
          onClick={prevSlide} 
          aria-label="Previous Slide"
        >
          <ChevronLeft size={24} />
        </button>

        <div 
          className="carousel-inner-container"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          <div className="carousel-track">
            {photos.map((photo, index) => {
              const isActive = index === activeIndex;
              const cardStyle = getCardStyle(index);

              return (
                <div 
                  key={photo.id}
                  className={`carousel-card-item ${isActive ? 'active' : ''}`}
                  style={cardStyle}
                  onClick={() => handleCardClick(index)}
                >
                  <div className="polaroid-card">
                    <div className="polaroid-image-container">
                      <img 
                        src={photo.url} 
                        alt={photo.title} 
                        className="polaroid-image" 
                        draggable="false" 
                        style={{ objectPosition: photo.objectPosition || 'center center' }} 
                      />
                      <div className="polaroid-overlay">
                        <span className="overlay-heart"><Heart size={24} fill="white" color="white" /></span>
                      </div>
                    </div>
                    <div className="polaroid-footer">
                      <span className="polaroid-date">{photo.date}</span>
                      <h3 className="polaroid-caption-title">{photo.title}</h3>
                      <p className="polaroid-desc">{photo.caption}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button 
          className="carousel-nav-btn next-btn" 
          onClick={nextSlide} 
          aria-label="Next Slide"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Slide Indicators */}
      <div className="carousel-indicators">
        {photos.map((_, index) => (
          <button
            key={index}
            className={`indicator-dot ${index === activeIndex ? 'active' : ''}`}
            onClick={() => setActiveIndex(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Lightbox Modal for Photo Details (triggered on clicking active card) */}
      {selectedPhoto && (
        <div className="lightbox-overlay" onClick={() => setSelectedPhoto(null)}>
          <div className="lightbox-content glass-panel" onClick={(e) => e.stopPropagation()}>
            <button className="lightbox-close-btn" onClick={() => setSelectedPhoto(null)} aria-label="Close Lightbox">
              <X size={24} />
            </button>
            <div className="lightbox-grid">
              <div className="lightbox-image-wrapper">
                <img 
                  src={selectedPhoto.url} 
                  alt={selectedPhoto.title} 
                  className="lightbox-img" 
                  style={{ objectPosition: selectedPhoto.objectPosition || 'center center' }} 
                />
              </div>
              <div className="lightbox-details">
                <div className="details-header">
                  <Heart size={20} fill="hsl(343, 90%, 60%)" color="hsl(343, 90%, 60%)" className="details-heart animate-pulse-slow" />
                  <h3>{selectedPhoto.title}</h3>
                </div>
                <p className="details-caption">{selectedPhoto.caption}</p>
                <div className="details-footer">
                  <span>Forever & Always ❤️</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{ __html: `
        .gallery-section-container {
          padding: 80px 20px;
          max-width: 1100px;
          margin: 0 auto;
          width: 100%;
        }

        .gallery-header {
          text-align: center;
          margin-bottom: 30px;
        }

        .gallery-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .gallery-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
        }

        /* 3D Carousel Layout */
        .carousel-outer-wrapper {
          position: relative;
          width: 100%;
          overflow: visible;
          padding: 40px 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .carousel-inner-container {
          position: relative;
          width: 100%;
          max-width: 900px;
          height: 480px;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1200px;
          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
        }

        .carousel-track {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
        }

        .carousel-card-item {
          position: absolute;
          left: 50%;
          top: 50%;
          width: 280px;
          height: 380px;
          transition: transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), opacity 0.6s ease, z-index 0.6s ease;
          cursor: pointer;
        }

        .polaroid-card {
          background: white;
          padding: 14px 14px 22px 14px;
          box-shadow: 0 10px 30px rgba(244, 63, 94, 0.06);
          border-radius: 16px;
          border: 1px solid rgba(244, 63, 94, 0.05);
          display: flex;
          flex-direction: column;
          gap: 12px;
          height: 100%;
          width: 100%;
          transition: box-shadow 0.6s ease, border-color 0.6s ease;
        }

        .carousel-card-item.active .polaroid-card {
          box-shadow: 0 20px 45px rgba(244, 63, 94, 0.22), 0 0 25px rgba(244, 63, 94, 0.12);
          border-color: rgba(244, 63, 94, 0.2);
        }

        .polaroid-image-container {
          position: relative;
          width: 100%;
          height: 200px;
          overflow: hidden;
          border-radius: 10px;
        }

        .polaroid-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          pointer-events: none;
        }

        .polaroid-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(244, 63, 94, 0.35);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }

        .carousel-card-item.active:hover .polaroid-overlay {
          opacity: 1;
        }

        .overlay-heart {
          transform: scale(0.6);
          transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .carousel-card-item.active:hover .overlay-heart {
          transform: scale(1);
        }

        .polaroid-footer {
          display: flex;
          flex-direction: column;
          gap: 4px;
          text-align: left;
        }

        .polaroid-date {
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.8px;
          font-weight: 700;
          color: hsl(343, 90%, 65%);
        }

        .polaroid-caption-title {
          font-size: 1.1rem;
          font-weight: 700;
          color: hsl(343, 40%, 25%);
          line-height: 1.2;
        }

        .polaroid-desc {
          font-size: 0.82rem;
          line-height: 1.4;
          color: hsl(343, 15%, 45%);
          font-weight: 500;
          overflow: hidden;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          transition: opacity 0.6s ease;
        }

        .carousel-card-item:not(.active) .polaroid-desc {
          opacity: 0.55;
        }

        /* Buttons Styling */
        .carousel-nav-btn {
          background: white;
          border: 1px solid rgba(244, 63, 94, 0.12);
          width: 48px;
          height: 48px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: hsl(343, 90%, 60%);
          box-shadow: 0 4px 15px rgba(244, 63, 94, 0.08);
          z-index: 30;
          transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          outline: none;
        }

        .carousel-nav-btn:hover {
          transform: scale(1.1);
          background: hsl(343, 90%, 60%);
          color: white;
          border-color: hsl(343, 90%, 60%);
          box-shadow: 0 6px 20px rgba(244, 63, 94, 0.18);
        }

        .carousel-nav-btn:active {
          transform: scale(0.95);
        }

        .prev-btn {
          margin-right: -10px;
        }

        .next-btn {
          margin-left: -10px;
        }

        /* Indicators Styling */
        .carousel-indicators {
          display: flex;
          justify-content: center;
          gap: 10px;
          margin-top: 10px;
        }

        .indicator-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: rgba(244, 63, 94, 0.18);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          padding: 0;
          outline: none;
        }

        .indicator-dot.active {
          background: hsl(343, 90%, 60%);
          transform: scale(1.35);
          box-shadow: 0 0 8px rgba(244, 63, 94, 0.35);
        }

        /* Lightbox modal styles */
        .lightbox-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: rgba(0, 0, 0, 0.65);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          padding: 20px;
          animation: fadeIn 0.3s ease-out;
        }

        .lightbox-content {
          max-width: 800px;
          width: 100%;
          background: rgba(255, 255, 255, 0.95);
          position: relative;
          padding: 30px;
          border-radius: 24px;
          animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
          overflow: hidden;
        }

        .lightbox-close-btn {
          position: absolute;
          top: 15px;
          right: 15px;
          background: rgba(244, 63, 94, 0.08);
          color: hsl(343, 90%, 55%);
          border: none;
          width: 38px;
          height: 38px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          z-index: 10;
        }

        .lightbox-close-btn:hover {
          transform: scale(1.1);
          background: rgba(244, 63, 94, 0.18);
        }

        .lightbox-grid {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: 30px;
        }

        .lightbox-image-wrapper {
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.08);
          max-height: 400px;
        }

        .lightbox-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .lightbox-details {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 10px 0;
          text-align: left;
        }

        .details-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 15px;
        }

        .details-header h3 {
          font-size: 1.8rem;
          color: hsl(343, 90%, 55%);
          line-height: 1.2;
        }

        .details-caption {
          font-size: 1rem;
          line-height: 1.7;
          color: hsl(343, 20%, 35%);
          margin-bottom: 30px;
          font-weight: 500;
        }

        .details-footer {
          font-family: 'Dancing Script', cursive;
          font-size: 1.5rem;
          font-weight: 700;
          color: hsl(343, 90%, 60%);
          text-align: right;
          border-top: 1px dashed rgba(244, 63, 94, 0.15);
          padding-top: 15px;
        }

        @media (max-width: 768px) {
          .carousel-inner-container {
            height: 450px;
          }
          .carousel-card-item {
            width: 220px;
            height: 330px;
          }
          .polaroid-image-container {
            height: 150px;
          }
          .polaroid-caption-title {
            font-size: 0.95rem;
          }
          .polaroid-desc {
            font-size: 0.75rem;
            -webkit-line-clamp: 2;
          }
          .lightbox-grid {
            grid-template-columns: 1fr;
            gap: 20px;
          }
          .lightbox-image-wrapper {
            max-height: 220px;
          }
          .lightbox-content {
            padding: 20px;
          }
          .prev-btn {
            left: 0;
          }
          .next-btn {
            right: 0;
          }
        }
      `}} />
    </div>
  );
};

export default MemoryGallery;
