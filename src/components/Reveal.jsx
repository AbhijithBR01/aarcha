import { motion } from 'framer-motion'

/**
 * Scroll-triggered reveal wrapper. Supports fade / rise / blur / scale.
 * Reusable across every section for consistent premium motion.
 */
const presets = {
  rise: { hidden: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
  scale: { hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } },
  blur: {
    hidden: { opacity: 0, filter: 'blur(14px)', y: 20 },
    show: { opacity: 1, filter: 'blur(0px)', y: 0 },
  },
  left: { hidden: { opacity: 0, x: -50 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 50 }, show: { opacity: 1, x: 0 } },
}

export default function Reveal({
  children,
  variant = 'rise',
  delay = 0,
  duration = 0.7,
  className = '',
  once = true,
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div
  return (
    <MotionTag
      className={className}
      variants={presets[variant]}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.25 }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
