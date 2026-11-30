import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * WelcomeAudio Component
 * Plays "Welcome to Zavyora Tech" audio once per session / first-time user visit.
 * Handled gracefully with HTML5 Audio and Web SpeechSynthesis fallback.
 * Complies with modern browser autoplay policies (triggers on load, or on first user click/interaction).
 */
export default function WelcomeAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasPlayed, setHasPlayed] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const audioRef = useRef(null);

  const playWelcomeVoice = () => {
    if (sessionStorage.getItem('zavyora_welcome_played')) {
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/welcome.mp3');
      audioRef.current.volume = 0.9;
    }

    const audio = audioRef.current;

    // Try playing immediately
    const promise = audio.play();

    if (promise !== undefined) {
      promise
        .then(() => {
          sessionStorage.setItem('zavyora_welcome_played', 'true');
          setHasPlayed(true);
          setIsPlaying(true);
          setShowNotification(true);

          audio.onended = () => {
            setIsPlaying(false);
            setTimeout(() => setShowNotification(false), 2500);
          };
        })
        .catch((error) => {
          console.warn('Browser requires interaction for audio:', error);

          // Listen to ANY pointer move, scroll, click, touch, or key anywhere on the window
          const unlockAndPlay = () => {
            if (sessionStorage.getItem('zavyora_welcome_played')) return;

            audio.play()
              .then(() => {
                sessionStorage.setItem('zavyora_welcome_played', 'true');
                setHasPlayed(true);
                setIsPlaying(true);
                setShowNotification(true);
                audio.onended = () => {
                  setIsPlaying(false);
                  setTimeout(() => setShowNotification(false), 2500);
                };
              })
              .catch(() => {
                // Speech synthesis backup
                if ('speechSynthesis' in window) {
                  const utterance = new SpeechSynthesisUtterance('Welcome to Zavyora Tech');
                  window.speechSynthesis.speak(utterance);
                  sessionStorage.setItem('zavyora_welcome_played', 'true');
                  setHasPlayed(true);
                }
              });

            cleanupListeners();
          };

          const cleanupListeners = () => {
            window.removeEventListener('pointerdown', unlockAndPlay);
            window.removeEventListener('click', unlockAndPlay);
            window.removeEventListener('touchstart', unlockAndPlay);
            window.removeEventListener('scroll', unlockAndPlay);
            window.removeEventListener('keydown', unlockAndPlay);
          };

          window.addEventListener('pointerdown', unlockAndPlay, { once: true, passive: true });
          window.addEventListener('click', unlockAndPlay, { once: true, passive: true });
          window.addEventListener('touchstart', unlockAndPlay, { once: true, passive: true });
          window.addEventListener('scroll', unlockAndPlay, { once: true, passive: true });
          window.addEventListener('keydown', unlockAndPlay, { once: true, passive: true });
        });
    }
  };

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem('zavyora_welcome_played');
    if (alreadyPlayed) {
      setHasPlayed(true);
      return;
    }

    // Attempt playback immediately and again after slight delay for DOM readiness
    playWelcomeVoice();
    const timer = setTimeout(playWelcomeVoice, 400);

    return () => clearTimeout(timer);
  }, []);

  const replayAudio = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio('/assets/welcome.mp3');
      audioRef.current.volume = 0.85;
    }
    audioRef.current.currentTime = 0;
    audioRef.current.play().then(() => {
      setIsPlaying(true);
      setShowNotification(true);
      audioRef.current.onended = () => {
        setIsPlaying(false);
        setTimeout(() => setShowNotification(false), 2500);
      };
    }).catch(() => {
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance('Welcome to Zavyora Tech');
        window.speechSynthesis.speak(utterance);
      }
    });
  };

  return (
    <>
      {/* Floating Audio Replay / Status Pill in bottom right corner */}
      <AnimatePresence>
        {showNotification && (
          <motion.div 
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-2.5 rounded-full bg-slate-900/95 border border-[#00A7E1]/50 backdrop-blur-xl shadow-2xl shadow-[#00A7E1]/20 pointer-events-auto"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00E5FF] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#00A7E1]"></span>
            </span>

            <Volume2 className="w-4 h-4 text-[#00E5FF] animate-pulse" />

            <span className="text-xs font-mono tracking-wide text-slate-200">
              "Welcome to Zavyora Tech"
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle manual replay icon button in footer or bottom corner */}
      <button
        onClick={replayAudio}
        aria-label="Replay Welcome Greeting"
        title="Replay Welcome Sound"
        className="fixed bottom-6 left-6 z-40 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-[#00A7E1]/50 backdrop-blur-md text-slate-400 hover:text-[#00E5FF] transition-all shadow-lg hover:shadow-[#00A7E1]/15 group"
      >
        <Volume2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
      </button>
    </>
  );
}
