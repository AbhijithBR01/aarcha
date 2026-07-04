import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MailOpen } from 'lucide-react'
import { openWhen } from '../../data/data'

/**
 * 💌 "Open When..." letters. Click an envelope to open its message in a modal.
 */
export default function OpenWhen() {
  const [active, setActive] = useState(null)

  return (
    <div className="flex h-full flex-col">
      <p className="mb-4 text-sm text-silver/70">Little letters for whenever you need them.</p>

      <div className="grid flex-1 grid-cols-2 gap-3">
        {openWhen.map((letter, i) => (
          <motion.button
            key={i}
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setActive(i)}
            className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-white/5 p-4 text-center hover:border-sky/40"
          >
            <Mail className="h-6 w-6 text-sky transition-transform group-hover:scale-110" />
            <span className="text-xs leading-snug text-silver/80">{letter.title}</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-navy/80 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass max-w-md rounded-3xl p-8 text-center"
            >
              <MailOpen className="mx-auto h-8 w-8 text-sky" />
              <h4 className="mt-3 font-display text-2xl font-semibold text-gradient">
                {openWhen[active].title}
              </h4>
              <p className="mt-4 font-hand text-2xl leading-relaxed text-white">
                {openWhen[active].message}
              </p>
              <button
                onClick={() => setActive(null)}
                className="mt-6 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
