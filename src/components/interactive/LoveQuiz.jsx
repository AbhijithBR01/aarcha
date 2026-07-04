import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, RotateCcw } from 'lucide-react'
import { quiz } from '../../data/data'

/**
 * 💙 Relationship Quiz. A gentle, un-losable quiz — every path ends in love.
 */
export default function LoveQuiz() {
  const [step, setStep] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState(null)

  const done = step >= quiz.length
  const current = quiz[step]

  const choose = (i) => {
    if (picked !== null) return
    setPicked(i)
    if (i === current.answer) setScore((s) => s + 1)
    setTimeout(() => {
      setPicked(null)
      setStep((s) => s + 1)
    }, 750)
  }

  const restart = () => {
    setStep(0)
    setScore(0)
    setPicked(null)
  }

  return (
    <div className="flex h-full flex-col">
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            className="flex flex-1 flex-col"
          >
            <div className="mb-3 flex items-center justify-between text-xs text-silver/60">
              <span>Question {step + 1} / {quiz.length}</span>
              <span className="flex items-center gap-1">
                <Heart className="h-3 w-3 text-blush" fill="currentColor" strokeWidth={0} /> {score}
              </span>
            </div>

            <h4 className="mb-4 font-display text-lg font-semibold">{current.q}</h4>

            <div className="grid flex-1 grid-cols-1 gap-2">
              {current.options.map((opt, i) => {
                const isCorrect = picked !== null && i === current.answer
                return (
                  <button
                    key={i}
                    onClick={() => choose(i)}
                    className={`flex items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition-colors ${
                      isCorrect
                        ? 'border-sky bg-sky/20 text-white'
                        : 'border-white/10 bg-white/5 hover:border-sky/40'
                    }`}
                  >
                    {opt}
                    {isCorrect && <Check className="h-4 w-4 text-sky" />}
                  </button>
                )
              })}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-1 flex-col items-center justify-center text-center"
          >
            <Heart className="h-10 w-10 text-blush" fill="currentColor" strokeWidth={0} />
            <h4 className="mt-3 font-display text-2xl font-semibold text-gradient">
              You scored {score} / {quiz.length}
            </h4>
            <p className="mt-2 text-sm text-silver/75">
              But let’s be honest — with us, every answer is love. 💙
            </p>
            <button
              onClick={restart}
              className="mt-5 flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm hover:bg-white/20"
            >
              <RotateCcw className="h-4 w-4" /> Play again
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
