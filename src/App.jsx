import React, { useState, useEffect } from 'react';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';
import GiftBox from './components/GiftBox';
import Cake from './components/Cake';
import Timeline from './components/Timeline';
import MemoryGallery from './components/MemoryGallery';
import { Heart, Calendar, ArrowDown, Sparkles, Star } from 'lucide-react';

// -------------------------------------------------------------
// FIXED BACKGROUND PHOTO PATHS:
// Edit these file paths to update the 3 fixed background photos!
// -------------------------------------------------------------
const BACKGROUND_PHOTO_LEFT = "/img8.png";
const BACKGROUND_PHOTO_CENTER = "/img7.png";
const BACKGROUND_PHOTO_RIGHT = "/img9.png";

function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [giftOpened, setGiftOpened] = useState(false);

  // -------------------------------------------------------------
  // CUSTOMIZATION TIPS:
  // 1. Change the birthday person's name below in the constant.
  // 2. Change the anniversary date or special start date below (used for calculating total special days together!).
  // -------------------------------------------------------------
  const BIRTHDAY_NAME = "Anshu"; // Change this to your loved one's name
  const TOGETHER_SINCE_DATE = "2023-09-14"; // Change to the date you met or started dating (YYYY-MM-DD)

  // Calculate days together
  const [daysCount, setDaysCount] = useState(0);

  useEffect(() => {
    const startDate = new Date(TOGETHER_SINCE_DATE);
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDaysCount(diffDays);
  }, []);

  const handleEnterSurprise = () => {
    setHasEntered(true);
    // Play music automatically once user interacts with the enter button
    // This complies with browser autoplay guidelines.
    const startAudioEvent = new CustomEvent('triggerMusicPlay');
    window.dispatchEvent(startAudioEvent);
  };

  return (
    <div className="birthday-app">
      {/* Background visual elements */}
      <div className="bg-blobs">
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
      </div>
      <FloatingHearts />

      {/* Fixed Background Photo Collage */}
      {hasEntered && (
        <div className="fixed-bg-collage">
          <div className="fixed-bg-photo-wrapper">
            <img src={BACKGROUND_PHOTO_LEFT} alt="" className="fixed-bg-photo" />
            <img src={BACKGROUND_PHOTO_CENTER} alt="" className="fixed-bg-photo" />
            <img src={BACKGROUND_PHOTO_RIGHT} alt="" className="fixed-bg-photo" />
          </div>
          <div className="fixed-bg-overlay" />
        </div>
      )}

      {/* Music Controller floating globally */}
      {hasEntered && <MusicPlayer />}

      {/* 1. Welcome Overlay / Gate (Browser Autoplay helper) */}
      {!hasEntered && (
        <div className="welcome-gate-overlay">
          <div className="welcome-card glass-panel">
            <div className="welcome-icon-glow">
              <Heart size={44} fill="hsl(343, 90%, 65%)" color="hsl(343, 90%, 65%)" className="animate-pulse-slow" />
            </div>
            {/* -------------------------------------------------------------
                CUSTOMIZATION TIPS:
                Change greeting heading or entry message here.
            ------------------------------------------------------------- */}
            <h1 className="welcome-title">A Special Surprise for You... 🌸</h1>
            <p className="welcome-message">
              I made something special to celebrate your birthday. Please turn on your sound for the full experience.
            </p>
            <button className="btn btn-primary enter-btn" onClick={handleEnterSurprise}>
              Open Your Surprise 💖
            </button>
          </div>
        </div>
      )}

      {/* Main Content Layout */}
      {hasEntered && (
        <div className="surprise-content-layout">
          {/* Header Navigation */}
          <header className="header-nav">
            <div className="nav-container">
              <div className="nav-logo">
                <Heart size={18} fill="hsl(343, 90%, 60%)" color="hsl(343, 90%, 60%)" />
                <span>Happy Birthday, {BIRTHDAY_NAME} 🌸</span>
              </div>
              <nav className="nav-links">
                <a href="#surprise-gift">Surprise</a>
                <a href="#our-story">Our Story</a>
                <a href="#our-memories">Memories</a>
                <a href="#bestie-shayari">Shayari</a>
                <a href="#bestie-report">Report</a>
                <a href="#birthday-cake">Cake</a>
              </nav>
            </div>
          </header>

          {/* Hero Section */}
          <section className="hero-section">
            <div className="hero-content">
              <div className="hero-celebration-pill">
                <Sparkles size={14} className="sparkle-gold" />
                <span>It's Your Special Day!</span>
                <Sparkles size={14} className="sparkle-gold" />
              </div>

              <h1 className="hero-headline">
                Happy Birthday, <span className="highlight-name">Anshuaaa Bestieee!</span> 🎂❤️
              </h1>
              <p className="hero-subtext">
                Ek aur saal bada hone ke liye congratulations... <br />
                but honestly, maturity abhi bhi pending hai. 😭😂
              </p>
              <p className="hero-subtext-special" style={{ fontSize: '1.1rem', fontStyle: 'italic', color: 'hsl(343, 40%, 35%)', marginTop: '-15px', marginBottom: '25px', fontWeight: '600' }}>
                Tu meri life ka woh character hai jiske bina story incomplete lagti hai. 🫶
              </p>

              {/* Memory Counter */}
              <div className="days-counter-widget glass-panel">
                <div className="counter-item">
                  <span className="counter-number">{daysCount} days</span>
                  <span className="counter-label">of this beautiful chaos ❤️</span>
                  <span className="counter-subtext" style={{ fontSize: '0.85rem', color: 'hsl(343, 20%, 45%)', marginTop: '12px', textAlign: 'center', lineHeight: '1.4', fontWeight: '600', maxWidth: '380px', display: 'block' }}>
                    {daysCount} days of laughs, random fights, late-night talks, stupid jokes, and memories that I wouldn't replace for anything.
                  </span>
                </div>
              </div>

              <a href="#surprise-gift" className="btn btn-primary hero-cta-btn">
                Ek surprise hai... click kar na 👀🎁
              </a>

              <div className="scroll-indicator">
                <span>Scroll down for more pagalpan</span>
                <ArrowDown size={16} className="arrow-bounce" />
              </div>
            </div>
          </section>

          {/* Surprise Letter Section */}
          <section className="section-divider">
            <GiftBox onOpenComplete={() => setGiftOpened(true)} />
          </section>

          {/* Memory Timeline Section */}
          <section className="section-divider">
            <Timeline />
          </section>

          {/* Photo Gallery Section */}
          <section className="section-divider">
            <MemoryGallery />
          </section>

          {/* Shayari Section */}
          <section className="section-divider" id="bestie-shayari">
            <div className="shayari-section-container">
              <div className="shayari-header">
                <h2 className="shayari-title">Dosti Ki Kuch Linein... ✍️❤️</h2>
                <p className="shayari-subtitle">Because standard wishes are too boring for our vibe</p>
              </div>
              <div className="shayari-grid">
                <div className="shayari-card glass-panel">
                  <Heart className="shayari-icon" size={20} fill="hsl(343, 90%, 65%)" color="hsl(343, 90%, 65%)" />
                  <p className="shayari-text">
                    "Na khoon ka rishta,<br />
                    na bachpan se saath,<br />
                    phir bhi tu ban gayi<br />
                    meri life ka sabse khoobsurat hissa." ❤️
                  </p>
                </div>
                <div className="shayari-card glass-panel">
                  <Sparkles className="shayari-icon" size={20} fill="#f59e0b" color="#f59e0b" />
                  <p className="shayari-text">
                    "Zindagi mein log toh bahut milte hain,<br />
                    par kuch log yaadon mein nahi,<br />
                    seedha dil mein reh jaate hain." 🫶
                  </p>
                </div>
                <div className="shayari-card glass-panel">
                  <Star className="shayari-icon" size={20} fill="#fbbf24" color="#fbbf24" />
                  <p className="shayari-text">
                    "Dosti teri thodi weird hai,<br />
                    thodi pagal hai,<br />
                    thodi toxic bhi kabhi-kabhi 😭,<br />
                    but ngl...<br />
                    meri favourite hai." ❤️
                  </p>
                </div>
                <div className="shayari-card glass-panel">
                  <Heart className="shayari-icon" size={20} fill="hsl(270, 80%, 60%)" color="hsl(270, 80%, 60%)" />
                  <p className="shayari-text">
                    "Waqt badla, jagah badli,<br />
                    log badle, situations badli...<br />
                    bas ek cheez same rahi —<br />
                    teri aur meri dosti." 🫶
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Funny Best Friend Section */}
          <section className="section-divider" id="bestie-report">
            <div className="report-section-container">
              <div className="report-header">
                <h2 className="report-title">Official Bestie Report 📋😂</h2>
                <p className="report-subtitle">A statistical breakdown of our ultimate partnership</p>
              </div>
              <div className="report-card-wrapper glass-panel">
                <div className="report-grid">
                  <div className="report-stat-item">
                    <span className="stat-value">99%</span>
                    <span className="stat-label">Bakchodi 🤡</span>
                  </div>
                  <div className="report-stat-item">
                    <span className="stat-value">100%</span>
                    <span className="stat-label">Gossip 🗣️</span>
                  </div>
                  <div className="report-stat-item">
                    <span className="stat-value">87%</span>
                    <span className="stat-label">Late Replies 🕒</span>
                  </div>
                  <div className="report-stat-item">
                    <span className="stat-value">200%</span>
                    <span className="stat-label">Emotional Support 🤗</span>
                  </div>
                  <div className="report-stat-item">
                    <span className="stat-value">∞</span>
                    <span className="stat-label">Inside Jokes 🤫</span>
                  </div>
                  <div className="report-stat-item">
                    <span className="stat-value">0%</span>
                    <span className="stat-label">Normal Behaviour 🤪</span>
                  </div>
                </div>
                <div className="report-safety-note">
                  <p>"Scientifically proven: Hum dono ko saath chhodna public safety ke against hai. 💀"</p>
                </div>
              </div>
            </div>
          </section>

          {/* Interactive Birthday Cake Section */}
          <section className="section-divider">
            <Cake />
          </section>

          {/* Final Emotional Love Note Section */}
          <section className="final-love-section">
            <div className="final-card-wrapper">
              <div className="final-love-card glass-panel">
                <div className="final-heart-holder">
                  <Star className="star-float star-1" size={16} fill="#fbbf24" color="#fbbf24" />
                  <Heart size={50} fill="hsl(343, 90%, 60%)" color="hsl(343, 90%, 60%)" className="final-pulse-heart" />
                  <Star className="star-float star-2" size={16} fill="#fbbf24" color="#fbbf24" />
                </div>

                <h2 className="final-heading">Last but not least... 🥹</h2>
                <p className="final-paragraph" style={{ fontSize: '1.25rem', color: 'hsl(343, 90%, 55%)', fontWeight: 'bold' }}>
                  Happy Birthday meri bestie! 🎂❤️
                </p>
                <p className="final-paragraph">
                  Teri life mein jitni khushiyan aayein, utni hi jitni baar humne bola hai
                  ‘bas ek last photo’ aur 47 photos kheench li. 😂
                </p>
                <p className="final-paragraph">
                  Stay happy. Stay crazy. Stay exactly the way you are.
                </p>
                <p className="final-paragraph" style={{ fontWeight: 'bold' }}>
                  And haan... party pending hai. Don't forget. 👀😂
                </p>
                <div className="final-signature">
                  <p className="signature-note">Some friendships are not made...</p>
                  <p className="signature-name">they just happen, and somehow become home. ❤️</p>
                </div>
              </div>
            </div>
          </section>

          {/* Footer Copyright */}
          <footer className="footer-copyright">
            <p>Made with Love ❤️ | Celebrating Anshu's Birthday</p>
          </footer>
        </div>
      )}

      {/* Add Custom Trigger Event Handling inside MusicPlayer */}
      <script dangerouslySetInnerHTML={{
        __html: `
        // Create bridging code for audio trigger
        window.addEventListener('triggerMusicPlay', () => {
          // Play background audio once user clicks on Enter button
          const playBtn = document.querySelector('.play-btn');
          if (playBtn) {
            // Give browser brief window to register click event before triggering play
            setTimeout(() => {
              playBtn.click();
            }, 100);
          }
        });
      `}} />

      <style dangerouslySetInnerHTML={{
        __html: `
        .birthday-app {
          position: relative;
          min-height: 100vh;
        }

        /* Welcome Gate Styles */
        .welcome-gate-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          background: radial-gradient(circle at center, #ffe4e6 0%, #fae8ff 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 20px;
          animation: fadeIn 0.5s ease-out;
        }

        .welcome-card {
          max-width: 480px;
          width: 100%;
          text-align: center;
          padding: 40px 30px;
          background: rgba(255, 255, 255, 0.7);
          box-shadow: 0 20px 50px rgba(244, 63, 94, 0.15);
          border-radius: 28px;
        }

        .welcome-icon-glow {
          width: 80px;
          height: 80px;
          background: #ffe4e6;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 24px auto;
          box-shadow: 0 10px 25px rgba(244, 63, 94, 0.15);
        }

        .welcome-title {
          font-size: 2.2rem;
          color: hsl(343, 90%, 55%);
          margin-bottom: 12px;
          line-height: 1.2;
        }

        .welcome-message {
          font-size: 1rem;
          line-height: 1.6;
          color: hsl(343, 20%, 45%);
          margin-bottom: 30px;
          font-weight: 500;
        }

        .enter-btn {
          animation: pulse 2s infinite;
        }

        /* Navigation Header */
        .header-nav {
          position: sticky;
          top: 0;
          z-index: 90;
          background: rgba(255, 255, 255, 0.4);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.5);
        }

        .nav-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 15px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: 'Dancing Script', cursive;
          font-weight: 700;
          font-size: 1.4rem;
          color: hsl(343, 90%, 55%);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .nav-links a {
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 700;
          color: hsl(343, 40%, 30%);
          transition: color 0.2s ease;
        }

        .nav-links a:hover {
          color: hsl(343, 90%, 60%);
        }

        /* Hero Section Styling */
        .hero-section {
          min-height: 90vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 20px;
          position: relative;
          text-align: center;
        }

        .hero-content {
          max-width: 750px;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: slideUp 0.8s ease-out;
        }

        .hero-celebration-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: #ffe4e6;
          border: 1.5px solid #fda4af;
          padding: 6px 16px;
          border-radius: 50px;
          color: #e11d48;
          font-weight: 700;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 24px;
        }

        .sparkle-gold {
          color: #d97706;
          fill: #f59e0b;
        }

        .hero-headline {
          font-size: 4rem;
          line-height: 1.1;
          color: hsl(343, 40%, 25%);
          margin-bottom: 18px;
        }

        .highlight-name {
          color: hsl(343, 90%, 60%);
          font-family: 'Dancing Script', cursive;
          font-weight: 700;
          position: relative;
          display: inline-block;
        }

        .highlight-name::after {
          content: '';
          position: absolute;
          bottom: 2px;
          left: 0;
          width: 100%;
          height: 6px;
          background: hsl(343, 100%, 90%);
          z-index: -1;
          border-radius: 2px;
        }

        .hero-subtext {
          font-size: 1.2rem;
          line-height: 1.6;
          color: hsl(343, 20%, 45%);
          margin-bottom: 35px;
          max-width: 600px;
        }

        /* Days Counter Widget */
        .days-counter-widget {
          padding: 20px 40px;
          background: rgba(255, 255, 255, 0.5);
          box-shadow: 0 10px 25px rgba(244,63,94,0.06);
          margin-bottom: 35px;
          border-radius: 20px;
        }

        .counter-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .counter-number {
          font-size: 2.8rem;
          font-weight: 700;
          color: hsl(343, 90%, 60%);
          line-height: 1;
          margin-bottom: 4px;
        }

        .counter-label {
          font-size: 0.9rem;
          font-weight: 700;
          color: hsl(343, 20%, 50%);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .hero-cta-btn {
          font-size: 1.2rem;
          padding: 16px 36px;
          margin-bottom: 50px;
        }

        /* Scroll Down Arrow */
        .scroll-indicator {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          color: hsl(343, 20%, 55%);
          font-weight: 700;
          font-size: 0.85rem;
        }

        .arrow-bounce {
          animation: bounceArrow 1.5s infinite;
        }

        @keyframes bounceArrow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(6px); }
        }

        /* Section divider spacers */
        .section-divider {
          border-bottom: 1.5px dashed rgba(244, 63, 94, 0.1);
          padding-bottom: 40px;
          margin-bottom: 40px;
        }

        /* Final Love Note Styling */
        .final-love-section {
          padding: 100px 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          background: linear-gradient(to top, rgba(254, 228, 230, 0.3) 0%, transparent 80%);
        }

        .final-card-wrapper {
          max-width: 650px;
          width: 100%;
        }

        .final-love-card {
          background: rgba(255, 255, 255, 0.7);
          padding: 50px 40px;
          border-radius: 28px;
          text-align: center;
          box-shadow: 0 20px 45px rgba(244, 63, 94, 0.1);
        }

        .final-heart-holder {
          position: relative;
          width: 80px;
          height: 80px;
          margin: 0 auto 24px auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .final-pulse-heart {
          animation: pulse 1.5s infinite;
        }

        .star-float {
          position: absolute;
        }

        .star-1 {
          top: 10px;
          left: -15px;
          animation: floatBubble 3s ease-in-out infinite alternate;
        }

        .star-2 {
          bottom: 10px;
          right: -15px;
          animation: floatBubble 3s ease-in-out infinite alternate-reverse;
        }

        .final-heading {
          font-size: 2.5rem;
          color: hsl(343, 90%, 55%);
          margin-bottom: 18px;
        }

        .final-paragraph {
          font-size: 1.05rem;
          line-height: 1.7;
          color: hsl(343, 40%, 25%);
          margin-bottom: 18px;
          font-weight: 500;
        }

        .final-signature {
          margin-top: 35px;
          border-top: 1.5px dashed rgba(244, 63, 94, 0.15);
          padding-top: 25px;
        }

        .signature-note {
          font-family: 'Dancing Script', cursive;
          font-size: 1.8rem;
          font-weight: 700;
          color: hsl(343, 90%, 55%);
          line-height: 1.1;
        }

        .signature-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: hsl(343, 20%, 45%);
          margin-top: 4px;
        }

        /* Footer styles */
        .footer-copyright {
          padding: 30px 20px;
          text-align: center;
          border-top: 1px solid rgba(244, 63, 94, 0.08);
          color: hsl(343, 20%, 55%);
          font-size: 0.85rem;
          font-weight: 600;
        }

        /* Fixed Background Photo Section */
        .fixed-bg-collage {
          position: fixed;
          top: 0;
          left: 0;
          width: 100vw;
          height: 100vh;
          z-index: 0; /* behind all content */
          pointer-events: none;
          overflow: hidden;
        }

        .fixed-bg-photo-wrapper {
          display: flex;
          width: 100%;
          height: 100%;
          flex-direction: row;
          align-items: stretch;
        }

        .fixed-bg-photo {
          width: 33.333%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0.4; /* set opacity to 0.4 as requested */
          filter: saturate(0.85) blur(1px); /* slight blur */
          transition: opacity 0.5s ease;
        }

        .fixed-bg-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            to bottom,
            rgba(255, 241, 242, 0.45) 0%,   /* soft pink transparent overlay */
            rgba(255, 255, 255, 0.5) 50%,
            rgba(250, 232, 255, 0.45) 100%   /* soft purple transparent overlay */
          );
          pointer-events: none;
        }

        /* Make sure all sections stay on top of the collage */
        .header-nav, .hero-section, .section-divider, .final-love-section, .footer-copyright {
          position: relative;
          z-index: 10;
        }

        /* Shayari Section Styling */
        .shayari-section-container {
          padding: 60px 20px;
          max-width: 1000px;
          margin: 0 auto;
          text-align: center;
        }

        .shayari-header {
          margin-bottom: 40px;
        }

        .shayari-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .shayari-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
        }

        .shayari-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 25px;
        }

        .shayari-card {
          background: rgba(255, 255, 255, 0.7);
          padding: 30px 20px;
          border-radius: 20px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .shayari-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 30px rgba(244,63,94,0.1);
        }

        .shayari-text {
          font-family: 'Dancing Script', cursive;
          font-size: 1.35rem;
          line-height: 1.6;
          color: hsl(343, 40%, 25%);
          font-weight: bold;
        }

        /* Funny Bestie Report Styling */
        .report-section-container {
          padding: 60px 20px;
          max-width: 800px;
          margin: 0 auto;
          text-align: center;
        }

        .report-header {
          margin-bottom: 40px;
        }

        .report-title {
          font-size: 2.8rem;
          color: hsl(343, 90%, 60%);
          margin-bottom: 8px;
        }

        .report-subtitle {
          font-size: 1.1rem;
          color: hsl(343, 20%, 45%);
        }

        .report-card-wrapper {
          background: rgba(255, 255, 255, 0.7);
          padding: 40px 30px;
          border-radius: 24px;
        }

        .report-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 30px;
        }

        .report-stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .stat-value {
          font-size: 2.5rem;
          font-weight: 700;
          color: hsl(343, 90%, 60%);
          line-height: 1.1;
        }

        .stat-label {
          font-size: 0.9rem;
          font-weight: 700;
          color: hsl(343, 20%, 45%);
          margin-top: 5px;
        }

        .report-safety-note {
          border-top: 1.5px dashed rgba(244, 63, 94, 0.15);
          padding-top: 25px;
          font-size: 1.05rem;
          font-style: italic;
          color: hsl(343, 40%, 30%);
          font-weight: 600;
        }

        /* Nav responsive */
        @media (max-width: 600px) {
          .nav-links {
            display: none; /* hide standard nav links on mobile for simplicity */
          }
          .hero-headline {
            font-size: 2.8rem;
          }
          .hero-subtext {
            font-size: 1.05rem;
          }
          .final-love-card {
            padding: 35px 20px;
          }
          .final-heading {
            font-size: 2rem;
          }
          .report-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 20px;
          }
          .stat-value {
            font-size: 2rem;
          }
          .stat-label {
            font-size: 0.8rem;
          }
        }
      `}} />
    </div>
  );
}

export default App;
