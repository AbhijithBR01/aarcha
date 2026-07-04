import { useRef, useState } from 'react'
import { motion } from 'framer-motion'

/**
 * A button that gently "leans" toward the cursor (magnetic effect),
 * with premium glow variants. Fully accessible (renders a real <button>).
 */
export default function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  ...props
}) {
  const ref = useRef(null)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - (rect.left + rect.width / 2)
    const y = e.clientY - (rect.top + rect.height / 2)
    setPos({ x: x * 0.25, y: y * 0.25 })
  }

  const reset = () => setPos({ x: 0, y: 0 })

  const variants = {
    primary:
      'bg-gradient-to-r from-primary to-sky text-white shadow-glow hover:shadow-[0_0_60px_rgba(37,99,235,0.7)]',
    ghost:
      'glass text-white hover:bg-white/10',
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onClick}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 200, damping: 15, mass: 0.5 }}
      className={`relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-wide transition-shadow duration-300 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  )
}
