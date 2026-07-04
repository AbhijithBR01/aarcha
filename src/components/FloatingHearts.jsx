import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'

/**
 * Slow-floating hearts rising up the screen. Used behind the hero.
 */
export default function FloatingHearts({ count = 12 }) {
  const hearts = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 18 + 12,
        delay: Math.random() * 10,
        duration: Math.random() * 8 + 10,
        opacity: Math.random() * 0.3 + 0.15,
      })),
    [count],
  )

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          className="absolute text-blush"
          style={{ left: `${h.left}%`, bottom: -30, opacity: h.opacity }}
          animate={{ y: [0, -700], rotate: [0, 15, -15, 0] }}
          transition={{
            duration: h.duration,
            delay: h.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <Heart size={h.size} fill="currentColor" strokeWidth={0} />
        </motion.div>
      ))}
    </div>
  )
}
