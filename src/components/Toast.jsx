import { AnimatePresence, motion } from 'framer-motion'
import { Award } from 'lucide-react'

/**
 * Tiny achievement / easter-egg toast that slides in from the top.
 * `toast` = { id, text } | null
 */
export default function Toast({ toast }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-24 z-[90] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="glass flex items-center gap-3 rounded-full px-5 py-3 shadow-glow"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky">
              <Award className="h-4 w-4 text-white" />
            </span>
            <span className="text-sm font-medium">{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
