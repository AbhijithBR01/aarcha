import { AnimatePresence, motion } from 'framer-motion'
import { X, Heart } from 'lucide-react'

/**
 * Generic glass modal used for the hidden (secret) letter easter egg.
 */
export default function Modal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-navy/85 p-5 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.85, y: 30 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative max-w-lg rounded-[2rem] p-8 text-center"
          >
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-silver/60 hover:bg-white/10 hover:text-white"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <Heart className="mx-auto h-9 w-9 text-blush" fill="currentColor" strokeWidth={0} />
            {title && (
              <h3 className="mt-3 font-display text-2xl font-semibold text-gradient">{title}</h3>
            )}
            <div className="mt-4">{children}</div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
