import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { timeline } from '../data/data'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import PhotoFrame from '../components/PhotoFrame'

/**
 * Vertical animated timeline. Cards alternate sides on desktop and
 * animate in as you scroll. A gradient "spine" runs down the middle
 * with a glowing heart node per milestone.
 */
export default function OurStory() {
  return (
    <section id="story" className="section-pad">
      <SectionHeading
        eyebrow="How it all began"
        title="Our Story"
        subtitle="Every love story is beautiful, but ours is my favorite. Here are the moments that brought us here."
      />

      <div className="relative mt-16">
        {/* Center spine (desktop) / left spine (mobile) */}
        <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-sky/60 via-primary/40 to-transparent md:left-1/2 md:-translate-x-1/2" />

        <div className="space-y-10 md:space-y-4">
          {timeline.map((item, i) => {
            const left = i % 2 === 0
            return (
              <div
                key={i}
                className={`relative flex items-center md:min-h-[9rem] ${
                  left ? 'md:justify-start' : 'md:justify-end'
                }`}
              >
                {/* Node */}
                <span className="absolute left-4 z-10 flex h-5 w-5 -translate-x-1/2 items-center justify-center md:left-1/2">
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-primary/40" />
                  <Heart className="h-4 w-4 text-blush" fill="currentColor" strokeWidth={0} />
                </span>

                {/* Card */}
                <Reveal
                  variant={left ? 'left' : 'right'}
                  className={`ml-10 w-full md:ml-0 md:w-[46%] ${left ? 'md:pr-10' : 'md:pl-10'}`}
                >
                  <motion.div
                    whileHover={{ y: -6 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="glass overflow-hidden p-4"
                  >
                    <div className="mb-4 aspect-[16/10] w-full overflow-hidden rounded-2xl">
                      <PhotoFrame src={item.photo} caption={item.title} />
                    </div>
                    <span className="text-xs font-medium uppercase tracking-widest text-sky">
                      {item.date}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-silver/75">
                      {item.description}
                    </p>
                  </motion.div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
