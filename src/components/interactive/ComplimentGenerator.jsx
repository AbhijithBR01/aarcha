import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import { compliments } from '../../data/data'

/**
 * ✨ Compliment Generator. One well-deserved compliment at a time.
 */
export default function ComplimentGenerator() {
  const [text, setText] = useState('Tap the button for your daily dose of truth ✨')
  const [key, setKey] = useState(0)

  const generate = () => {
    setText(compliments[Math.floor(Math.random() * compliments.length)])
    setKey((k) => k + 1)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="mb-4 text-sm text-silver/70">Because you deserve to hear these. ✨</p>

      <div className="flex min-h-[6rem] items-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={key}
            initial={{ opacity: 0, scale: 0.9, filter: 'blur(8px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display text-xl italic leading-relaxed text-white"
          >
            “{text}”
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.button
        whileTap={{ scale: 0.92 }}
        onClick={generate}
        className="mt-5 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-sky px-6 py-2.5 text-sm font-medium text-white shadow-glow"
      >
        <Sparkles className="h-4 w-4" />
        Compliment me
      </motion.button>
    </div>
  )
}
