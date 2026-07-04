import { AnimatePresence, motion } from 'framer-motion'
import { Gift, Heart } from 'lucide-react'
import { surprise } from '../data/data'
import MagneticButton from '../components/MagneticButton'

/**
 * The grand finale. A glowing button that, when clicked, transforms the page:
 * triggers the celebration overlay (handled in App), fades the music, and
 * reveals Abhijith's final message with a slow, cinematic entrance.
 *
 * Props:
 *   opened    - whether the surprise has been revealed
 *   onOpen    - fired on button click (App launches confetti + music fade)
 */
export default function SurpriseSection({ opened, onOpen }) {
  return (
    <section
      id="surprise"
      className="relative flex min-h-[90vh] flex-col items-center justify-center px-5 py-24 text-center"
    >
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <span className="eyebrow">One last thing…</span>
            <h2 className="mb-8 max-w-xl font-display text-4xl font-semibold sm:text-5xl">
              I saved the best <span className="text-gradient">for last</span>.
            </h2>

            {/* Pulsing glow ring behind the button */}
            <div className="relative">
              <motion.span
                className="absolute inset-0 -z-10 rounded-full bg-primary/40 blur-2xl"
                animate={{ scale: [1, 1.4, 1], opacity: [0.5, 0.9, 0.5] }}
                transition={{ duration: 2.5, repeat: Infinity }}
              />
              <MagneticButton onClick={onOpen} className="px-9 py-4 text-base">
                <Gift className="h-5 w-5" />
                {surprise.buttonLabel}
              </MagneticButton>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="message"
            initial={{ opacity: 0, y: 30, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto max-w-2xl rounded-[2rem] p-8 sm:p-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
              className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky shadow-glow"
            >
              <Heart className="h-8 w-8 text-white" fill="currentColor" strokeWidth={0} />
            </motion.div>

            <h2 className="font-hand text-4xl font-bold text-gradient sm:text-5xl">
              {surprise.title}
            </h2>

            <div className="mt-6 space-y-4">
              {surprise.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.35, duration: 0.8 }}
                  className="text-base leading-relaxed text-silver/90 sm:text-lg"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 + surprise.paragraphs.length * 0.35 + 0.3 }}
              className="mt-8"
            >
              <p className="font-hand text-2xl text-silver/80">{surprise.signOff}</p>
              <p className="font-hand text-4xl font-bold text-gradient">{surprise.signature}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
