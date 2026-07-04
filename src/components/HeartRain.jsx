import { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'

/**
 * A burst of hearts raining down the whole screen. Triggered by the
 * double-click-the-title easter egg. Auto-dismissed by the parent.
 */
export default function HeartRain({ active }) {
  const drops = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.8,
        duration: Math.random() * 1.5 + 2,
        size: Math.random() * 18 + 14,
        rotate: Math.random() * 60 - 30,
      })),
    [],
  )

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-[85] overflow-hidden"
          exit={{ opacity: 0 }}
        >
          {drops.map((d) => (
            <motion.span
              key={d.id}
              className="absolute top-[-8%] text-blush"
              style={{ left: `${d.left}%` }}
              initial={{ y: 0, opacity: 0, rotate: d.rotate }}
              animate={{ y: '112vh', opacity: [0, 1, 1, 0] }}
              transition={{ duration: d.duration, delay: d.delay, ease: 'easeIn' }}
            >
              <Heart size={d.size} fill="currentColor" strokeWidth={0} />
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
