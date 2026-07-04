import { useMemo } from 'react'
import { motion } from 'framer-motion'

/**
 * The immersive night-sky backdrop:
 *  - twinkling stars
 *  - drifting aurora blobs
 *  - shooting stars
 *  - soft floating particles
 *
 * Purely decorative and fixed behind all content. Stars are clickable
 * (see App: clicking a star reveals a random love message — easter egg).
 */
export default function StarfieldBackground({ onStarClick }) {
  // Generate a stable set of stars once.
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size: Math.random() * 2 + 1,
        delay: Math.random() * 3,
        duration: Math.random() * 2 + 2,
      })),
    [],
  )

  const particles = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: Math.random() * 6 + 3,
        delay: Math.random() * 8,
        duration: Math.random() * 12 + 14,
      })),
    [],
  )

  const shooting = useMemo(
    () =>
      Array.from({ length: 3 }, (_, i) => ({
        id: i,
        top: Math.random() * 40,
        left: Math.random() * 60,
        delay: i * 6 + Math.random() * 4,
      })),
    [],
  )

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient sky */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy via-[#0d1533] to-[#0a1026] transition-colors duration-700" />

      {/* Aurora glow blobs */}
      <div className="absolute -top-1/4 left-1/4 h-[60vh] w-[60vh] rounded-full bg-primary/20 blur-[120px] animate-aurora" />
      <div
        className="absolute top-1/3 right-1/4 h-[50vh] w-[50vh] rounded-full bg-sky/20 blur-[120px] animate-aurora"
        style={{ animationDelay: '4s' }}
      />
      <div
        className="absolute bottom-0 left-1/2 h-[45vh] w-[45vh] rounded-full bg-blush/10 blur-[120px] animate-aurora"
        style={{ animationDelay: '8s' }}
      />

      {/* Twinkling, clickable stars */}
      {stars.map((s) => (
        <button
          key={s.id}
          onClick={() => onStarClick?.()}
          className="pointer-events-auto absolute rounded-full bg-white animate-twinkle hover:!opacity-100"
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
            boxShadow: '0 0 6px rgba(255,255,255,0.8)',
          }}
          aria-label="A star — click for a little message"
        />
      ))}

      {/* Shooting stars */}
      {shooting.map((s) => (
        <motion.div
          key={s.id}
          className="absolute h-[2px] w-24 rounded-full bg-gradient-to-r from-white to-transparent"
          style={{ top: `${s.top}%`, left: `${s.left}%` }}
          initial={{ opacity: 0, x: 0, y: 0 }}
          animate={{ opacity: [0, 1, 0], x: 320, y: 180 }}
          transition={{
            duration: 1.4,
            delay: s.delay,
            repeat: Infinity,
            repeatDelay: 12,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Soft rising particles */}
      {particles.map((p) => (
        <motion.span
          key={p.id}
          className="absolute rounded-full bg-sky/30 blur-[1px]"
          style={{ left: `${p.left}%`, bottom: -20, width: p.size, height: p.size }}
          animate={{ y: [-0, -window.innerHeight - 40], opacity: [0, 0.6, 0] }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  )
}
