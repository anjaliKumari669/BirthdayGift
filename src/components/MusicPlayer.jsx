import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Music, Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  // Background Music URL - Cute & romantic piano track ("Warm Memories" by Keys of Moon)
  // Feel free to replace this URL with your own romantic song MP3 link!
  // E.g., placing a "song.mp3" in your public folder and setting the source to "/song.mp3"
  const MUSIC_URL = "/tip-tip-barsa-paani.mp3";

  useEffect(() => {
    // Initialize audio
    audioRef.current = new Audio(MUSIC_URL);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.5;

    // Cleanup on unmount
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch((error) => {
          console.log("Playback failed. This is common in browsers before user interaction:", error);
          alert("Click anywhere on the screen first, then try playing the music again! ❤️");
        });
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="music-player-container">
      {/* Floating cute music player widget */}
      <div className={`music-widget ${isPlaying ? 'playing' : ''}`}>
        <div className="disk-container" onClick={togglePlay}>
          <div className="music-disk">
            <div className="disk-center">
              <HeartIcon />
            </div>
          </div>
          <span className="music-pulse-icon">
            <Music size={16} />
          </span>
        </div>

        <div className="music-controls">
          <div className="music-info">
            <span className="music-title">Warm Memories Piano 🌸</span>
            <span className="music-status">{isPlaying ? 'Playing sweetness...' : 'Music paused'}</span>
          </div>

          <div className="button-group">
            <button className="control-btn play-btn" onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
              {isPlaying ? <Pause size={18} /> : <Play size={18} className="play-icon-offset" />}
            </button>
            <button className="control-btn mute-btn" onClick={toggleMute} aria-label={isMuted ? 'Unmute' : 'Mute'}>
              {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .music-player-container {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 100;
        }

        .music-widget {
          display: flex;
          align-items: center;
          background: rgba(255, 255, 255, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1.5px solid rgba(255, 255, 255, 0.8);
          padding: 10px 16px 10px 10px;
          border-radius: 40px;
          box-shadow: 0 10px 30px rgba(244, 63, 94, 0.15);
          gap: 12px;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          max-width: 65px;
          overflow: hidden;
        }

        .music-widget.playing, 
        .music-widget:hover {
          max-width: 280px;
        }

        .disk-container {
          position: relative;
          cursor: pointer;
          flex-shrink: 0;
        }

        .music-disk {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: linear-gradient(135deg, #1e293b 30%, #475569 50%, #1e293b 70%);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
          transition: transform 0.4s ease;
        }

        .playing .music-disk {
          animation: spinDisk 4s linear infinite;
        }

        .disk-center {
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #fda4af; /* Rose 300 */
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .music-pulse-icon {
          position: absolute;
          top: -4px;
          right: -4px;
          background: hsl(343, 100%, 75%);
          color: white;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }

        .playing .music-pulse-icon {
          animation: pulse 1.5s infinite;
        }

        .music-controls {
          display: flex;
          align-items: center;
          gap: 12px;
          opacity: 0;
          transform: translateX(10px);
          transition: all 0.3s ease;
          pointer-events: none;
          white-space: nowrap;
        }

        .music-widget.playing .music-controls,
        .music-widget:hover .music-controls {
          opacity: 1;
          transform: translateX(0);
          pointer-events: auto;
        }

        .music-info {
          display: flex;
          flex-direction: column;
        }

        .music-title {
          font-size: 0.85rem;
          font-weight: 700;
          color: hsl(343, 40%, 25%);
        }

        .music-status {
          font-size: 0.7rem;
          color: hsl(343, 20%, 50%);
        }

        .button-group {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .control-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          background: #ffe4e6;
          color: #e11d48;
        }

        .control-btn:hover {
          transform: scale(1.1);
          background: #fecdd3;
        }

        .play-icon-offset {
          transform: translateX(1px);
        }

        @keyframes spinDisk {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        @media (max-width: 480px) {
          .music-player-container {
            bottom: 16px;
            right: 16px;
          }
        }
      `}} />
    </div>
  );
};

const HeartIcon = () => (
  <svg width="6" height="6" viewBox="0 0 24 24" fill="#ffffff">
    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
  </svg>
);

export default MusicPlayer;
