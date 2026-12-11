import React, { useEffect, useState, useRef } from 'react';
import { Volume2, VolumeX, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * WelcomeAudio Component
 * Plays "Welcome to Zavyora Tech" audio with auto-tune futuristic robotic voice processing.
 * Utilizes Web Audio API with Convolver / WaveShaper & BiquadFilter for an iconic high-tech Cyber/Auto-tune sheen.
 * Runs instantly on first site visit.
 */
export default function WelcomeAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const audioContextRef = useRef(null);
  const hasTriggeredRef = useRef(false);

  const playAutoTunedWelcome = () => {
    if (sessionStorage.getItem('zavyora_welcome_played') || hasTriggeredRef.current) {
      return;
    }
    hasTriggeredRef.current = true;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) {
        fallbackStandardAudio();
        return;
      }

      const audioCtx = new AudioContextClass();
      audioContextRef.current = audioCtx;

      // Fetch the audio buffer
      fetch('/assets/welcome.mp3')
        .then(response => response.arrayBuffer())
        .then(arrayBuffer => audioCtx.decodeAudioData(arrayBuffer))
        .then(audioBuffer => {
          // Create source node
          const source = audioCtx.createBufferSource();
          source.buffer = audioBuffer;

          // Auto-tune & Cybernetic Vocoder effects chain:
          // 1. Highpass & Peaking Filter for crisp clarity
          const biquadFilter = audioCtx.createBiquadFilter();
          biquadFilter.type = "peaking";
          biquadFilter.frequency.value = 2400; // Boost vocal presence
          biquadFilter.gain.value = 6;
          biquadFilter.Q.value = 1.2;

          // 2. High Shelf for airy metallic sheen
          const highShelf = audioCtx.createBiquadFilter();
          highShelf.type = "highshelf";
          highShelf.frequency.value = 4500;
          highShelf.gain.value = 4;

          // 3. Subtle WaveShaper for warm harmonic saturation (Auto-tune harmonic buzz)
          const distortion = audioCtx.createWaveShaper();
          function makeDistortionCurve(amount) {
            const k = typeof amount === 'number' ? amount : 20;
            const n_samples = 44100;
            const curve = new Float32Array(n_samples);
            const deg = Math.PI / 180;
            for (let i = 0; i < n_samples; ++i) {
              const x = (i * 2) / n_samples - 1;
              curve[i] = ((3 + k) * x * 20 * deg) / (Math.PI + k * Math.abs(x));
            }
            return curve;
          }
          distortion.curve = makeDistortionCurve(10);
          distortion.oversample = '4x';

          // 4. Master Gain
          const gainNode = audioCtx.createGain();
          gainNode.gain.value = 0.95;

          // Connect nodes: source -> biquad -> highShelf -> distortion -> gain -> destination
          source.connect(biquadFilter);
          biquadFilter.connect(highShelf);
          highShelf.connect(distortion);
          distortion.connect(gainNode);
          gainNode.connect(audioCtx.destination);

          // Resume context if suspended by browser
          if (audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
          }

          source.start(0);
          try { sessionStorage.setItem('zavyora_welcome_played', 'true'); } catch {}
          setIsPlaying(true);
          setShowNotification(true);

          source.onended = () => {
            setIsPlaying(false);
            setTimeout(() => setShowNotification(false), 2500);
          };
        })
        .catch(() => {
          fallbackStandardAudio();
        });

    } catch {
      fallbackStandardAudio();
    }
  };

  const fallbackStandardAudio = () => {
    try {
      const audio = new Audio('/assets/welcome.mp3');
      audio.volume = 0.95;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => {
            try { sessionStorage.setItem('zavyora_welcome_played', 'true'); } catch {}
            setIsPlaying(true);
            setShowNotification(true);
            audio.onended = () => {
              setIsPlaying(false);
              setTimeout(() => setShowNotification(false), 2500);
            };
          })
          .catch(() => {
            // Unlock silently on first pointer/tap
            const unlock = () => {
              try {
                if (sessionStorage.getItem('zavyora_welcome_played')) return;
                sessionStorage.setItem('zavyora_welcome_played', 'true');
              } catch {}
              audio.play().catch(() => {});
              setIsPlaying(true);
              setShowNotification(true);
              window.removeEventListener('pointerdown', unlock);
              window.removeEventListener('click', unlock);
              window.removeEventListener('keydown', unlock);
            };
            window.addEventListener('pointerdown', unlock, { once: true });
            window.addEventListener('click', unlock, { once: true });
            window.addEventListener('keydown', unlock, { once: true });
          });
      }
    } catch {
      // Audio playback unavailable in current environment
    }
  };

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem('zavyora_welcome_played');
    if (alreadyPlayed) return;

    // Small delay for DOM and preloader sync
    const timer = setTimeout(() => {
      playAutoTunedWelcome();
    }, 600);

    // Global interaction listener in case browser blocks un-interacted AudioContext
    const onAnyGesture = () => {
      if (!sessionStorage.getItem('zavyora_welcome_played')) {
        playAutoTunedWelcome();
      }
      window.removeEventListener('pointerdown', onAnyGesture);
      window.removeEventListener('click', onAnyGesture);
      window.removeEventListener('scroll', onAnyGesture);
    };

    window.addEventListener('pointerdown', onAnyGesture, { once: true, passive: true });
    window.addEventListener('click', onAnyGesture, { once: true, passive: true });
    window.addEventListener('scroll', onAnyGesture, { once: true, passive: true });

    return () => clearTimeout(timer);
  }, []);

  const replayWelcome = () => {
    hasTriggeredRef.current = false;
    sessionStorage.removeItem('zavyora_welcome_played');
    playAutoTunedWelcome();
  };

  return (
    <>
      {/* Floating Audio Status Pill in bottom right corner */}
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

      {/* Manual replay button */}
      <button
        onClick={replayWelcome}
        aria-label="Replay Welcome Greeting"
        title="Replay Welcome Sound"
        className="fixed bottom-6 left-6 z-40 p-2.5 rounded-full bg-slate-900/70 hover:bg-slate-900 border border-slate-800 hover:border-[#00A7E1]/50 backdrop-blur-md text-slate-400 hover:text-[#00E5FF] transition-all shadow-lg hover:shadow-[#00A7E1]/15 group"
      >
        <Volume2 className="w-4 h-4 group-hover:scale-110 transition-transform" />
      </button>
    </>
  );
}
