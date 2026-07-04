import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { couple } from '../data/data'

/**
 * Footer with a tiny hidden easter egg: the small heart icon on the right
 * unlocks a secret letter (wired via onSecretHeart in App).
 */
export default function Footer({ onSecretHeart }) {
  return (
    <footer className="relative border-t border-white/10 px-5 py-10 text-center">
      <p className="font-display text-lg">
        Made with{' '}
        <Heart className="inline h-4 w-4 text-blush" fill="currentColor" strokeWidth={0} /> by{' '}
        <span className="text-gradient font-semibold">{couple.him}</span> for{' '}
        <span className="text-gradient font-semibold">{couple.her}</span>
      </p>
      <p className="mt-2 text-xs text-silver/50">
        Happy First Anniversary · {new Date().getFullYear()}
      </p>

      {/* Secret heart — psst, click me */}
      <motion.button
        whileHover={{ scale: 1.3, rotate: 12 }}
        onClick={onSecretHeart}
        className="mx-auto mt-4 block text-silver/20 transition-colors hover:text-blush"
        aria-label="A little secret"
        title="…"
      >
        <Heart className="h-4 w-4" fill="currentColor" strokeWidth={0} />
      </motion.button>
    </footer>
  )
}
