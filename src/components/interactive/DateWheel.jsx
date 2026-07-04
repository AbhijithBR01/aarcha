import { useState } from 'react'
import { motion } from 'framer-motion'
import { dateIdeas } from '../../data/data'

/**
 * 🎡 Date Idea Wheel. Spin to land on a random date idea.
 * A conic-gradient wheel with a fixed pointer; result shown below.
 */
export default function DateWheel() {
  const [rotation, setRotation] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const [result, setResult] = useState(null)

  const slice = 360 / dateIdeas.length

  const spin = () => {
    if (spinning) return
    setSpinning(true)
    setResult(null)
    const winner = Math.floor(Math.random() * dateIdeas.length)
    // 5+ full turns, then land so the winner sits under the top pointer.
    const target = 360 * 5 + (360 - winner * slice - slice / 2)
    const next = rotation - (rotation % 360) + target
    setRotation(next)
    setTimeout(() => {
      setResult(dateIdeas[winner])
      setSpinning(false)
    }, 4200)
  }

  const colors = ['#2563EB', '#38BDF8', '#1e40af', '#0ea5e9', '#3b82f6', '#0284c7', '#60a5fa', '#1d4ed8']
  const gradient = dateIdeas
    .map((_, i) => `${colors[i % colors.length]} ${i * slice}deg ${(i + 1) * slice}deg`)
    .join(', ')

  return (
    <div className="flex h-full flex-col items-center">
      <p className="mb-4 text-sm text-silver/70">Can’t decide on a date? Let fate spin. 🎡</p>

      <div className="relative mx-auto h-52 w-52">
        {/* Pointer */}
        <div className="absolute left-1/2 top-[-6px] z-10 h-0 w-0 -translate-x-1/2 border-x-[10px] border-t-[16px] border-x-transparent border-t-blush" />

        <motion.div
          className="h-52 w-52 rounded-full border-4 border-white/20 shadow-glow"
          style={{ background: `conic-gradient(${gradient})` }}
          animate={{ rotate: rotation }}
          transition={{ duration: 4, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Center hub */}
        <button
          onClick={spin}
          disabled={spinning}
          className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-navy text-xs font-semibold text-white ring-4 ring-white/20 hover:bg-navy2 disabled:opacity-70"
        >
          {spinning ? '…' : 'SPIN'}
        </button>
      </div>

      <div className="mt-5 min-h-[3rem] text-center">
        {result && (
          <motion.p
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-2xl bg-gradient-to-r from-primary/30 to-sky/20 px-4 py-3 text-sm font-medium"
          >
            {result}
          </motion.p>
        )}
      </div>
    </div>
  )
}
