import { useState } from 'react'
import { motion } from 'framer-motion'
import { gallery } from '../data/data'
import SectionHeading from '../components/SectionHeading'
import PhotoFrame from '../components/PhotoFrame'
import Lightbox from '../components/Lightbox'

/**
 * Interactive masonry gallery of 20 editable polaroids.
 *  - CSS columns masonry layout
 *  - hover zoom + slight tilt (polaroid feel)
 *  - click to open the lightbox (with keyboard nav)
 *  - lazy-loaded images
 */
export default function MemoryGallery() {
  const [active, setActive] = useState(null)

  // Give polaroids a little organic variety.
  const tilts = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2', 'rotate-0']

  return (
    <section id="memories" className="section-pad">
      <SectionHeading
        eyebrow="A year in pictures"
        title="Our Memories"
        subtitle="Twenty little windows into us. Tap any polaroid to relive the moment."
      />

      <div className="mt-14 columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
        {gallery.map((item, i) => (
          <motion.button
            key={item.id}
            onClick={() => setActive(i)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
            whileHover={{ scale: 1.03, zIndex: 10 }}
            className={`group block w-full break-inside-avoid rounded-xl bg-white p-2.5 pb-6 shadow-card transition-transform ${
              tilts[i % tilts.length]
            } hover:rotate-0`}
          >
            <div className="aspect-square w-full overflow-hidden rounded-lg">
              <div className="h-full w-full transition-transform duration-500 group-hover:scale-110">
                <PhotoFrame src={item.src} caption={item.caption} rounded="rounded-lg" />
              </div>
            </div>
            <p className="mt-2 text-center font-hand text-lg text-navy">{item.caption}</p>
          </motion.button>
        ))}
      </div>

      <Lightbox items={gallery} index={active} onClose={() => setActive(null)} onNavigate={setActive} />
    </section>
  )
}
