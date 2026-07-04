import { motion } from 'framer-motion'
import { letter } from '../data/data'
import Reveal from '../components/Reveal'

/**
 * The handwritten love letter, on an animated "paper" surface with a subtle
 * lift on hover. Body text supports multiple paragraphs (split on blank lines).
 */
export default function LoveLetter() {
  const paragraphs = letter.body.split('\n\n')

  return (
    <section id="letter" className="section-pad">
      <Reveal variant="scale">
        <motion.article
          whileHover={{ rotateX: 2, rotateY: -2 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20 }}
          className="relative mx-auto max-w-2xl overflow-hidden rounded-[2rem] p-8 sm:p-12 [transform-style:preserve-3d]"
          style={{
            background:
              'linear-gradient(135deg, #fdfcfb 0%, #f6f1ea 100%)',
            boxShadow: '0 30px 80px -20px rgba(11,17,32,0.7)',
          }}
        >
          {/* Faint ruled lines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage: 'repeating-linear-gradient(#000 0 1px, transparent 1px 34px)',
              backgroundPosition: '0 70px',
            }}
          />

          <div className="relative text-navy">
            <h2 className="font-hand text-4xl font-bold text-primary sm:text-5xl">
              {letter.greeting}
            </h2>

            <div className="mt-6 space-y-4">
              {paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.15 * i, duration: 0.7 }}
                  className="font-hand text-xl leading-relaxed text-slate-700 sm:text-2xl"
                >
                  {p}
                </motion.p>
              ))}
            </div>

            <div className="mt-8">
              <p className="font-hand text-xl text-slate-600">{letter.signOff}</p>
              <p className="font-hand text-4xl font-bold text-primary">
                {letter.signature} ❤️
              </p>
            </div>
          </div>
        </motion.article>
      </Reveal>
    </section>
  )
}
