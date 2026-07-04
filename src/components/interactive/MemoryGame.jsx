import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { RotateCcw, Trophy } from 'lucide-react'

/**
 * 🎮 Memory Match Game. Flip cards to match pairs of romantic emojis.
 * Tracks moves and celebrates when every pair is found.
 */
const EMOJIS = ['💙', '🌙', '⭐', '💌', '🌹', '🫶', '🎶', '✨']

// Fisher–Yates shuffle (no Math.random ban issues — this is the browser)
function shuffled() {
  const deck = [...EMOJIS, ...EMOJIS].map((e, i) => ({ id: i, emoji: e }))
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export default function MemoryGame() {
  const [deck, setDeck] = useState(shuffled)
  const [flipped, setFlipped] = useState([]) // indices currently face-up
  const [matched, setMatched] = useState([]) // matched card ids
  const [moves, setMoves] = useState(0)

  const won = matched.length === deck.length

  const reset = () => {
    setDeck(shuffled())
    setFlipped([])
    setMatched([])
    setMoves(0)
  }

  const clickCard = (idx) => {
    if (flipped.length === 2 || flipped.includes(idx) || matched.includes(deck[idx].id)) return
    setFlipped((f) => [...f, idx])
  }

  useEffect(() => {
    if (flipped.length !== 2) return
    setMoves((m) => m + 1)
    const [a, b] = flipped
    if (deck[a].emoji === deck[b].emoji) {
      setMatched((m) => [...m, deck[a].id, deck[b].id])
      setFlipped([])
    } else {
      const t = setTimeout(() => setFlipped([]), 800)
      return () => clearTimeout(t)
    }
  }, [flipped, deck])

  const isUp = (idx) => flipped.includes(idx) || matched.includes(deck[idx].id)

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex items-center justify-between text-sm text-silver/70">
        <span>Moves: {moves}</span>
        <button onClick={reset} className="flex items-center gap-1 hover:text-white">
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </button>
      </div>

      <div className="grid grid-cols-4 gap-2">
        {deck.map((card, idx) => (
          <button
            key={card.id}
            onClick={() => clickCard(idx)}
            className="[perspective:800px] aspect-square"
            aria-label="Memory card"
          >
            <motion.div
              className="relative h-full w-full [transform-style:preserve-3d]"
              animate={{ rotateY: isUp(idx) ? 180 : 0 }}
              transition={{ duration: 0.4 }}
            >
              <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-gradient-to-br from-primary/40 to-navy2 [backface-visibility:hidden]">
                <span className="text-lg text-sky/60">💙</span>
              </div>
              <div
                className={`absolute inset-0 flex items-center justify-center rounded-xl text-2xl [backface-visibility:hidden] [transform:rotateY(180deg)] ${
                  matched.includes(card.id) ? 'bg-sky/25' : 'bg-white/10'
                }`}
              >
                {card.emoji}
              </div>
            </motion.div>
          </button>
        ))}
      </div>

      {won && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-3 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary/30 to-sky/20 px-4 py-2 text-sm font-medium"
        >
          <Trophy className="h-4 w-4 text-yellow-300" />
          You matched them all in {moves} moves — just like us. 💙
        </motion.div>
      )}
    </div>
  )
}
