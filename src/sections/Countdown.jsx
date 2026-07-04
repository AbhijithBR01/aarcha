import { motion } from 'framer-motion'
import { couple } from '../data/data'
import { useCountdown } from '../hooks/useCountdown'
import Reveal from '../components/Reveal'

/**
 * Live "time together" counter, headlined by total days.
 * Change the anniversary date in data.js → couple.anniversaryDate
 */
function Unit({ value, label }) {
  return (
    <div className="glass flex min-w-[74px] flex-col items-center rounded-2xl px-4 py-3 sm:min-w-[92px]">
      <motion.span
        key={value}
        initial={{ y: -12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="font-display text-3xl font-semibold tabular-nums text-white sm:text-4xl"
      >
        {String(value).padStart(2, '0')}
      </motion.span>
      <span className="mt-1 text-[10px] uppercase tracking-[0.25em] text-sky/70">{label}</span>
    </div>
  )
}

export default function Countdown() {
  const { days, hours, minutes, seconds } = useCountdown(couple.anniversaryDate)

  return (
    <section className="section-pad !py-20">
      <Reveal variant="scale">
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow">Still counting</span>
          <h2 className="font-display text-5xl font-semibold sm:text-7xl">
            <span className="text-gradient">{days}</span>
          </h2>
          <p className="mt-1 text-lg tracking-wide text-silver/80">Days Together 💙</p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Unit value={days} label="Days" />
            <Unit value={hours} label="Hours" />
            <Unit value={minutes} label="Minutes" />
            <Unit value={seconds} label="Seconds" />
          </div>

          <p className="mt-6 text-sm italic text-silver/60">
            …and every single second, I’d choose you again.
          </p>
        </div>
      </Reveal>
    </section>
  )
}
