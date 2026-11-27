import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';
import { useMusic } from '../context/MusicContext.jsx';

export default function BackgroundMusic() {
  const { available, isPlaying, toggle, volume, setVolume, volumeSupported } = useMusic();
  const [open, setOpen] = useState(false);

  if (!available) return null;

  const VolIcon = volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <motion.div
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex items-center gap-1 rounded-full border border-white/50 bg-gradient-to-r from-sindoor-500/90 to-marigold-600/90 p-1.5 shadow-dreamy backdrop-blur-md sm:right-6 sm:bottom-6"
      initial={{ opacity: 0, y: 30, scale: 0.8 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 30, scale: 0.8 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
    >
      <AnimatePresence initial={false}>
        {open && volumeSupported && (
          <motion.div
            className="flex items-center overflow-hidden"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 112, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
          >
            <input
              type="range"
              min={0}
              max={1}
              step={0.01}
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              aria-label="Music volume"
              className="range-sakura mx-3 w-[88px]"
              style={{ '--fill': `${volume * 100}%` }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {volumeSupported && (
        <motion.button
          type="button"
          onClick={() => setOpen((o) => !o)}
          whileTap={{ scale: 0.9 }}
          className="hidden h-10 w-10 place-items-center rounded-full text-white hover:bg-white/15 sm:grid"
          aria-label={open ? 'Hide volume' : 'Show volume'}
          aria-expanded={open}
        >
          <VolIcon className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}

      <motion.button
        type="button"
        onClick={toggle}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.92 }}
        className="relative grid h-11 w-11 place-items-center overflow-hidden rounded-full border border-white/60 bg-[radial-gradient(circle_at_center,#fff7ed_0_12%,#f5a524_13%_18%,#9f1239_19%_32%,#fef3c7_33%_36%,#be123c_37%_58%,#7f1d1d_59%)] text-white shadow-[0_6px_18px_rgba(127,29,29,0.28)]"
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        aria-pressed={isPlaying}
        title={isPlaying ? 'Music ON — tap to pause' : 'Music OFF — tap to play'}
      >
        <motion.span
          className="absolute inset-0 rounded-full"
          animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
          transition={isPlaying ? { duration: 8, repeat: Infinity, ease: 'linear' } : { duration: 0.35 }}
          aria-hidden="true"
        />
        <span className="relative grid h-7 w-7 place-items-center rounded-full bg-plum-900/75 backdrop-blur-sm">
          {isPlaying ? <Pause className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 translate-x-px fill-current" />}
        </span>
        <span className="sr-only">{isPlaying ? 'Music ON' : 'Music OFF'}</span>
      </motion.button>
    </motion.div>
  );
}
