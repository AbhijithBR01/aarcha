import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

/**
 * 💕 Love Meter. Press & hold (or click) to fill the meter.
 * It playfully refuses to stop at 100% — because some things are infinite.
 */
export default function LoveMeter() {
  const [value, setValue] = useState(0)

  const pump = () => setValue((v) => Math.min(100, v + 12))

  const label =
    value === 0
      ? 'Tap to measure…'
      : value < 40
        ? 'Warming up 💙'
        : value < 80
          ? 'Getting serious 💓'
          : value < 100
            ? 'Almost overflowing 💗'
            : 'Off the charts — infinite ∞ ❤️'

  return (
    <div className="flex h-full flex-col items-center justify-center">
      <p className="mb-5 text-sm text-silver/70">How much do I love you? Let’s measure. 💕</p>

      <div className="relative h-52 w-24 overflow-hidden rounded-full border border-white/15 bg-white/5">
        <motion.div
          className="absolute bottom-0 w-full bg-gradient-to-t from-primary via-sky to-blush"
          animate={{ height: `${value}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 15 }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.span
            key={value}
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="font-display text-2xl font-bold text-white drop-shadow"
          >
            {value === 100 ? '∞' : `${value}%`}
          </motion.span>
        </div>
      </div>

      <p className="mt-4 h-6 text-center text-sm font-medium text-sky">{label}</p>

      <motion.button
        whileTap={{ scale: 0.9 }}
        onClick={pump}
        className="mt-3 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-sky px-6 py-2.5 text-sm font-medium text-white shadow-glow"
      >
        <Heart className="h-4 w-4" fill="currentColor" strokeWidth={0} />
        Pump the love
      </motion.button>
    </div>
  )
}
