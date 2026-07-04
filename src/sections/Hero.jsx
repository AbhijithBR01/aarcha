import { motion } from 'framer-motion'
import { ChevronDown, Sparkles, Music } from 'lucide-react'
import { hero, couple } from '../data/data'
import FloatingHearts from '../components/FloatingHearts'
import MagneticButton from '../components/MagneticButton'

/**
 * Full-screen hero. Big animated heading, subtitle, two CTAs, scroll cue.
 * Double-clicking the title triggers a "heart rain" easter egg (see App).
 */
export default function Hero({ onBeginStory, onPlayMusic, onTitleDoubleClick }) {
  const words = hero.heading.split(' ')

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-5 text-center"
    >
      <FloatingHearts count={14} />

      {/* Eyebrow */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="glass mb-6 flex items-center gap-2 rounded-full px-4 py-1.5 text-xs tracking-widest text-sky"
      >
        <Sparkles className="h-3.5 w-3.5" />
        {couple.tagline}
      </motion.div>

      {/* Heading — word-by-word reveal */}
      <h1
        onDoubleClick={onTitleDoubleClick}
        className="max-w-4xl cursor-pointer select-none font-display text-4xl font-semibold leading-[1.1] sm:text-6xl md:text-7xl"
        title="Psst… try double-clicking me 💙"
      >
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="mr-3 inline-block"
          >
            {word.includes('Aarcha') || word === couple.her ? (
              <span className="text-gradient">{word}</span>
            ) : (
              word
            )}
          </motion.span>
        ))}
      </h1>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-6 max-w-xl font-body text-base italic leading-relaxed text-silver/80 sm:text-lg"
      >
        “{hero.subtitle}”
      </motion.p>

      {/* CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="mt-9 flex flex-col items-center gap-4 sm:flex-row"
      >
        <MagneticButton onClick={onBeginStory}>
          Begin Our Story
          <ChevronDown className="h-4 w-4" />
        </MagneticButton>
        <MagneticButton variant="ghost" onClick={onPlayMusic}>
          <Music className="h-4 w-4" />
          Play Music
        </MagneticButton>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={onBeginStory}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 flex flex-col items-center gap-2 text-silver/50"
        aria-label="Scroll down"
      >
        <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
          className="flex h-9 w-5 items-start justify-center rounded-full border border-silver/30 p-1"
        >
          <span className="h-2 w-1 rounded-full bg-sky" />
        </motion.span>
      </motion.button>
    </section>
  )
}
