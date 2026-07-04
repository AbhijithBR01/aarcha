import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import { randomMemories } from '../../data/data'

/**
 * 🎲 Random Memory Generator. Shuffle up a sweet memory each click.
 */
export default function RandomMemory() {
  const [memory, setMemory] = useState(randomMemories[0])
  const [key, setKey] = useState(0)

  const roll = () => {
    let next = memory
    while (next === memory && randomMemories.length > 1) {
      next = randomMemories[Math.floor(Math.random() * randomMemories.length)]
    }
    setMemory(next)
    setKey((k) => k + 1)
  }

  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <p className="mb-4 text-sm text-silver/70">Roll the dice for a random “remember when…” 🎲</p>

      <div className="flex min-h-[6rem] items-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={key}
            initial={{ opacity: 0, rotateX: 90 }}
            animate={{ opacity: 1, rotateX: 0 }}
            exit={{ opacity: 0, rotateX: -90 }}
            transition={{ duration: 0.4 }}
            className="font-hand text-2xl leading-relaxed text-white"
          >
            {memory}
          </motion.p>
        </AnimatePresence>
      </div>

      <motion.button
        whileTap={{ rotate: 180, scale: 0.9 }}
        onClick={roll}
        className="mt-5 flex items-center gap-2 rounded-full bg-gradient-to-r from-primary to-sky px-6 py-2.5 text-sm font-medium text-white shadow-glow"
      >
        <Shuffle className="h-4 w-4" />
        Shuffle memory
      </motion.button>
    </div>
  )
}
