import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'
import ClickHearts from '../components/interactive/ClickHearts'
import OpenWhen from '../components/interactive/OpenWhen'
import DateWheel from '../components/interactive/DateWheel'
import LoveMeter from '../components/interactive/LoveMeter'
import MemoryGame from '../components/interactive/MemoryGame'
import RandomMemory from '../components/interactive/RandomMemory'
import ComplimentGenerator from '../components/interactive/ComplimentGenerator'
import LoveQuiz from '../components/interactive/LoveQuiz'

/**
 * The playground: eight beautifully-animated mini experiences in glass tiles.
 * `onHeartClick` bubbles up from ClickHearts for the hidden 10-heart achievement.
 */
function Tile({ title, emoji, span = '', children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className={`glass flex flex-col p-6 ${span}`}
    >
      <h3 className="mb-1 font-display text-xl font-semibold">
        <span className="mr-2">{emoji}</span>
        {title}
      </h3>
      <div className="mt-3 flex-1">{children}</div>
    </motion.div>
  )
}

export default function Interactive({ onHeartClick }) {
  return (
    <section id="fun" className="section-pad">
      <SectionHeading
        eyebrow="Just for you"
        title="Play With Me"
        subtitle="A little corner of games, secrets, and surprises — all made with you in mind."
      />

      <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        <Tile title="Click the Hearts" emoji="❤️">
          <ClickHearts onHeartClick={onHeartClick} />
        </Tile>

        <Tile title="Open When…" emoji="💌">
          <OpenWhen />
        </Tile>

        <Tile title="Date Idea Wheel" emoji="🎡">
          <DateWheel />
        </Tile>

        <Tile title="Love Meter" emoji="💕">
          <LoveMeter />
        </Tile>

        <Tile title="Memory Match" emoji="🎮">
          <MemoryGame />
        </Tile>

        <Tile title="Compliment Generator" emoji="✨">
          <ComplimentGenerator />
        </Tile>

        <Tile title="Random Memory" emoji="🎲" span="lg:col-span-1">
          <RandomMemory />
        </Tile>

        <Tile title="Relationship Quiz" emoji="💙" span="md:col-span-2">
          <LoveQuiz />
        </Tile>
      </div>
    </section>
  )
}
