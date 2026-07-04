import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useEffect } from 'react'
import PhotoFrame from './PhotoFrame'

/**
 * Full-screen lightbox for the memories gallery, with prev/next + keyboard nav.
 */
export default function Lightbox({ items, index, onClose, onNavigate }) {
  const open = index !== null

  useEffect(() => {
    if (!open) return
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNavigate((index + 1) % items.length)
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + items.length) % items.length)
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [open, index, items.length, onClose, onNavigate])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy/90 p-4 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <button
            className="absolute right-5 top-5 rounded-full glass p-2 text-white hover:bg-white/10"
            onClick={onClose}
            aria-label="Close"
          >
            <X />
          </button>

          <button
            className="absolute left-4 rounded-full glass p-2 text-white hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index - 1 + items.length) % items.length)
            }}
            aria-label="Previous"
          >
            <ChevronLeft />
          </button>

          <motion.div
            key={index}
            className="relative max-h-[80vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-white p-3 shadow-glow"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
              <PhotoFrame src={items[index].src} caption={items[index].caption} rounded="rounded-xl" />
            </div>
            <p className="py-3 text-center font-hand text-2xl text-navy">
              {items[index].caption}
            </p>
          </motion.div>

          <button
            className="absolute right-4 rounded-full glass p-2 text-white hover:bg-white/10"
            onClick={(e) => {
              e.stopPropagation()
              onNavigate((index + 1) % items.length)
            }}
            aria-label="Next"
          >
            <ChevronRight />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
