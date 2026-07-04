import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { heartMessages } from '../../data/data'

/**
 * ❤️ Click hearts to reveal messages.
 * A grid of hearts; clicking one pops a random love message and reports
 * the click upward (App counts total heart clicks for a hidden achievement).
 */
export default function ClickHearts({ onHeartClick }) {
  const [message, setMessage] = useState(null)
  const [popped, setPopped] = useState({})

  const reveal = (i) => {
    const msg = heartMessages[Math.floor(Math.random() * heartMessages.length)]
    setMessage({ text: msg, key: Date.now() })
    setPopped((p) => ({ ...p, [i]: true }))
    onHeartClick?.()
  }

  return (
    <div className="flex h-full flex-col">
      <p className="mb-4 text-sm text-silver/70">Tap a heart for a little secret 💌</p>

      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.8 }}
            onClick={() => reveal(i)}
            className={`flex aspect-square items-center justify-center rounded-2xl transition-colors ${
              popped[i] ? 'bg-blush/20' : 'bg-white/5 hover:bg-white/10'
            }`}
            aria-label="Reveal a message"
          >
            <Heart
              className={popped[i] ? 'text-blush' : 'text-sky/70'}
              fill={popped[i] ? 'currentColor' : 'none'}
            />
          </motion.button>
        ))}
      </div>

      <div className="mt-4 min-h-[3.5rem] flex-1">
        <AnimatePresence mode="wait">
          {message && (
            <motion.p
              key={message.key}
              initial={{ opacity: 0, scale: 0.9, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl bg-gradient-to-r from-primary/30 to-sky/20 px-4 py-3 text-center text-sm font-medium text-white"
            >
              {message.text}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
