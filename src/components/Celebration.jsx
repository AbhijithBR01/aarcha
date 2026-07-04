import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'

/**
 * Full-screen celebration overlay: confetti + fireflies + sparkles + a
 * heart explosion radiating from the center. Used by the final Surprise
 * and by the Konami "celebration mode" easter egg.
 *
 * Purely visual, pointer-events-none so it never blocks clicks.
 */
export default function Celebration({ active }) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.6,
        duration: Math.random() * 2 + 2.5,
        rotate: Math.random() * 360,
        color: ['#2563EB', '#38BDF8', '#F472B6', '#FFFFFF', '#93C5FD'][i % 5],
        size: Math.random() * 8 + 6,
      })),
    [],
  )

  const fireflies = useMemo(
    () =>
      Array.from({ length: 30 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        delay: Math.random() * 3,
        duration: Math.random() * 3 + 2,
      })),
    [],
  )

  const hearts = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => {
        const angle = (i / 24) * Math.PI * 2
        return {
          id: i,
          x: Math.cos(angle) * (Math.random() * 200 + 150),
          y: Math.sin(angle) * (Math.random() * 200 + 150),
          delay: Math.random() * 0.3,
        }
      }),
    [],
  )

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Confetti */}
          {confetti.map((c) => (
            <motion.span
              key={`c-${c.id}`}
              className="absolute top-[-5%] rounded-sm"
              style={{ left: `${c.left}%`, width: c.size, height: c.size * 0.5, background: c.color }}
              initial={{ y: 0, rotate: c.rotate, opacity: 1 }}
              animate={{ y: '110vh', rotate: c.rotate + 360, opacity: [1, 1, 0] }}
              transition={{ duration: c.duration, delay: c.delay, repeat: Infinity, ease: 'linear' }}
            />
          ))}

          {/* Fireflies */}
          {fireflies.map((f) => (
            <motion.span
              key={`f-${f.id}`}
              className="absolute h-1.5 w-1.5 rounded-full bg-yellow-200"
              style={{ left: `${f.left}%`, top: `${f.top}%`, boxShadow: '0 0 10px 2px rgba(253,224,71,0.8)' }}
              animate={{ opacity: [0, 1, 0], scale: [0.5, 1.3, 0.5] }}
              transition={{ duration: f.duration, delay: f.delay, repeat: Infinity }}
            />
          ))}

          {/* Sparkles */}
          {fireflies.map((f) => (
            <motion.span
              key={`s-${f.id}`}
              className="absolute text-white"
              style={{ left: `${(f.left + 30) % 100}%`, top: `${(f.top + 20) % 100}%` }}
              animate={{ opacity: [0, 1, 0], scale: [0, 1, 0], rotate: 90 }}
              transition={{ duration: 1.6, delay: f.delay, repeat: Infinity }}
            >
              ✦
            </motion.span>
          ))}

          {/* Heart explosion from center */}
          <div className="absolute left-1/2 top-1/2">
            {hearts.map((h) => (
              <motion.div
                key={`h-${h.id}`}
                className="absolute text-blush"
                initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
                animate={{ x: h.x, y: h.y, scale: [0, 1.2, 0.8], opacity: [1, 1, 0] }}
                transition={{ duration: 1.6, delay: h.delay, repeat: Infinity, repeatDelay: 0.6 }}
              >
                <Heart size={22} fill="currentColor" strokeWidth={0} />
              </motion.div>
            ))}
          </div>

          {/* Soft radial glow pulse */}
          <motion.div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 50%, rgba(56,189,248,0.15), transparent 60%)',
            }}
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  )
}
