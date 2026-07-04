import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { reasons } from '../data/data'
import SectionHeading from '../components/SectionHeading'

/**
 * 15 glowing flip cards. Click (or Enter/Space) to flip and reveal the reason.
 * Uses 3D transforms with backface hidden for a clean flip.
 */
function FlipCard({ front, back, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="[perspective:1200px]"
    >
      <button
        onClick={() => setFlipped((f) => !f)}
        className="relative h-52 w-full text-left [transform-style:preserve-3d] transition-transform duration-700"
        style={{ transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
        aria-label={`Reason ${index + 1}: ${front}. Click to reveal.`}
      >
        {/* Front */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-gradient-to-br from-navy2 to-primary/20 p-5 text-center [backface-visibility:hidden] shadow-card">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky shadow-glow">
            <Heart className="h-5 w-5 text-white" fill="currentColor" strokeWidth={0} />
          </span>
          <span className="font-display text-xl font-semibold">{front}</span>
          <span className="text-[11px] uppercase tracking-widest text-sky/70">Tap to reveal</span>
        </div>

        {/* Back */}
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl border border-sky/30 bg-gradient-to-br from-primary/40 to-sky/25 p-6 text-center [backface-visibility:hidden] shadow-glow [transform:rotateY(180deg)]">
          <Sparkles className="h-5 w-5 text-white/80" />
          <p className="text-sm leading-relaxed text-white">{back}</p>
        </div>
      </button>
    </motion.div>
  )
}

export default function LoveReasons() {
  return (
    <section id="reasons" className="section-pad">
      <SectionHeading
        eyebrow="Just a few of infinite"
        title="Reasons I Love You"
        subtitle="Fifteen reasons — though the truth is I could never finish counting."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((r, i) => (
          <FlipCard key={i} index={i} front={r.front} back={r.back} />
        ))}
      </div>
    </section>
  )
}
