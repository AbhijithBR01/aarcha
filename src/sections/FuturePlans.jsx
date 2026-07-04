import { motion } from 'framer-motion'
import { Plane, Sunset, Clapperboard, Cake, Heart, Infinity, Sparkles } from 'lucide-react'
import { futurePlans } from '../data/data'
import SectionHeading from '../components/SectionHeading'

// Map data.js icon names → imported components (tree-shakeable).
// Add any lucide-react icon you reference in data.js here.
const ICONS = { Plane, Sunset, Clapperboard, Cake, Heart, Infinity, Sparkles }

/**
 * "Our Next Adventures" — glass cards for everything still to come.
 * Icons are referenced by name from data.js (any lucide-react icon).
 */
export default function FuturePlans() {
  return (
    <section id="future" className="section-pad">
      <SectionHeading
        eyebrow="What comes next"
        title="Our Next Adventures"
        subtitle="This year was only the beginning. Here’s a glimpse of the forever I want with you."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {futurePlans.map((plan, i) => {
          const Icon = ICONS[plan.icon] || Sparkles
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group glass relative overflow-hidden p-7"
            >
              {/* Glow on hover */}
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-sky/20 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-0" />

              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-sky shadow-glow">
                <Icon className="h-6 w-6 text-white" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{plan.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver/75">{plan.text}</p>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
