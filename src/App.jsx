import { useCallback, useRef, useState } from 'react'

// Backgrounds & chrome
import StarfieldBackground from './components/StarfieldBackground'
import Navbar from './components/Navbar'
import MusicPlayer from './components/MusicPlayer'

// Sections (the scroll story)
import Hero from './sections/Hero'
import OurStory from './sections/OurStory'
import MemoryGallery from './sections/MemoryGallery'
import LoveLetter from './sections/LoveLetter'
import LoveReasons from './sections/LoveReasons'
import Interactive from './sections/Interactive'
import Countdown from './sections/Countdown'
import FuturePlans from './sections/FuturePlans'
import SurpriseSection from './sections/SurpriseSection'
import Footer from './sections/Footer'

// Overlays & easter-egg helpers
import Celebration from './components/Celebration'
import HeartRain from './components/HeartRain'
import Toast from './components/Toast'
import Modal from './components/Modal'
import { useKonamiCode } from './hooks/useKonamiCode'
import { heartMessages, hiddenLetter } from './data/data'

/**
 * =========================================================================
 *  App — orchestrates the whole experience and every easter egg:
 *    • Click a star           → random love message toast
 *    • Click the moon (navbar) → day / night theme switch
 *    • Double-click the title  → heart rain
 *    • Secret footer heart     → hidden letter modal
 *    • Konami code             → celebration mode
 *    • Click 10 hearts (Fun)   → hidden achievement
 *  Everything else lives inside its own section component.
 * =========================================================================
 */
export default function App() {
  const musicRef = useRef(null)

  // ---- global UI state -------------------------------------------------
  const [theme, setTheme] = useState('dark')
  const [celebrate, setCelebrate] = useState(false)
  const [heartRain, setHeartRain] = useState(false)
  const [surpriseOpen, setSurpriseOpen] = useState(false)
  const [hiddenOpen, setHiddenOpen] = useState(false)
  const [toast, setToast] = useState(null)

  // heart-click achievement counter
  const heartCount = useRef(0)
  const achieved = useRef(false)

  // ---- helpers ---------------------------------------------------------
  const showToast = useCallback((text) => {
    setToast({ id: Date.now(), text })
    setTimeout(() => setToast(null), 3200)
  }, [])

  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  // ---- easter eggs -----------------------------------------------------

  // ⭐ Click a star → random love message
  const handleStarClick = useCallback(() => {
    const msg = heartMessages[Math.floor(Math.random() * heartMessages.length)]
    showToast(msg)
  }, [showToast])

  // 🌙 Toggle day / night
  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'day' : 'dark'
      document.documentElement.classList.toggle('day', next === 'day')
      return next
    })
  }, [])

  // ❤️❤️ Double-click title → heart rain
  const handleTitleDoubleClick = useCallback(() => {
    setHeartRain(true)
    setTimeout(() => setHeartRain(false), 3500)
  }, [])

  // 💙 Secret footer heart → hidden letter
  const handleSecretHeart = useCallback(() => setHiddenOpen(true), [])

  // 🎮 Konami code → celebration mode
  useKonamiCode(
    useCallback(() => {
      setCelebrate(true)
      showToast('🎉 Celebration mode unlocked!')
      musicRef.current?.play()
      setTimeout(() => setCelebrate(false), 6000)
    }, [showToast]),
  )

  // 💗 Count heart clicks (Fun section) → achievement at 10
  const handleHeartClick = useCallback(() => {
    heartCount.current += 1
    if (heartCount.current === 10 && !achieved.current) {
      achieved.current = true
      showToast('🏆 Achievement: You really do love me — 10 hearts!')
    }
  }, [showToast])

  // 🎁 Final surprise → transform page
  const handleOpenSurprise = useCallback(() => {
    setSurpriseOpen(true)
    setCelebrate(true)
    musicRef.current?.fadeOut() // soft music fade
    setTimeout(() => setCelebrate(false), 8000)
  }, [])

  // ---- render ----------------------------------------------------------
  return (
    <div className="relative min-h-screen">
      {/* Fixed immersive background (clickable stars) */}
      <StarfieldBackground onStarClick={handleStarClick} />

      {/* Chrome */}
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <MusicPlayer ref={musicRef} />

      {/* Overlays */}
      <Celebration active={celebrate} />
      <HeartRain active={heartRain} />
      <Toast toast={toast} />
      <Modal open={hiddenOpen} onClose={() => setHiddenOpen(false)} title={hiddenLetter.title}>
        <p className="font-hand text-2xl leading-relaxed text-white">{hiddenLetter.body}</p>
      </Modal>

      {/* The story */}
      <main>
        <Hero
          onBeginStory={() => scrollTo('story')}
          onPlayMusic={() => musicRef.current?.toggle()}
          onTitleDoubleClick={handleTitleDoubleClick}
        />
        <OurStory />
        <MemoryGallery />
        <LoveLetter />
        <LoveReasons />
        {/* <Interactive onHeartClick={handleHeartClick} /> */}
        <Countdown />
        <FuturePlans />
        <SurpriseSection opened={surpriseOpen} onOpen={handleOpenSurprise} />
      </main>

      <Footer onSecretHeart={handleSecretHeart} />
    </div>
  )
}
