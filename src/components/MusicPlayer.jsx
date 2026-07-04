import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Repeat, Music2, ChevronDown } from 'lucide-react'
import { music } from '../data/data'

/**
 * Floating glass music player.
 *  Play / Pause / Mute / Loop / Progress scrub / Volume.
 *  Exposes an imperative `toggle()` / `play()` so the Hero "Play Music"
 *  button and the final surprise can control it.
 *
 *  Drop your MP3 path into data.js → music.src
 */
const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(false)
  const [loop, setLoop] = useState(true)
  const [volume, setVolume] = useState(0.7)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [collapsed, setCollapsed] = useState(false)

  useImperativeHandle(ref, () => ({
    play: () => audioRef.current?.play().then(() => setPlaying(true)).catch(() => {}),
    toggle: () => togglePlay(),
    fadeOut: () => fadeOut(),
  }))

  useEffect(() => {
    if (!music.src) return

    const playMusic = () => {
      const a = audioRef.current
      if (!a) return

      a.play()
        .then(() => setPlaying(true))
        .catch(() => {
          window.addEventListener('pointerdown', playAfterInteraction, { once: true })
          window.addEventListener('keydown', playAfterInteraction, { once: true })
        })
    }

    const playAfterInteraction = () => {
      const a = audioRef.current
      if (!a) return

      a.play().then(() => setPlaying(true)).catch(() => {})
    }

    const timeout = window.setTimeout(playMusic, 800)

    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('pointerdown', playAfterInteraction)
      window.removeEventListener('keydown', playAfterInteraction)
    }
  }, [])

  const togglePlay = () => {
    const a = audioRef.current
    if (!a) return
    if (a.paused) {
      a.play().then(() => setPlaying(true)).catch(() => {})
    } else {
      a.pause()
      setPlaying(false)
    }
  }

  const fadeOut = () => {
    const a = audioRef.current
    if (!a) return
    const step = a.volume / 20
    const id = setInterval(() => {
      a.volume = Math.max(0, a.volume - step)
      if (a.volume <= 0.01) {
        clearInterval(id)
        a.pause()
        setPlaying(false)
        a.volume = volume
      }
    }, 60)
  }

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = muted ? 0 : volume
  }, [volume, muted])

  const onTime = () => {
    const a = audioRef.current
    if (a) setProgress(a.currentTime)
  }

  const onScrub = (e) => {
    const a = audioRef.current
    if (a) {
      a.currentTime = Number(e.target.value)
      setProgress(a.currentTime)
    }
  }

  const fmt = (s) => {
    if (!s || Number.isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60).toString().padStart(2, '0')
    return `${m}:${sec}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="fixed bottom-5 right-5 z-50 w-[260px]"
    >
      <audio
        ref={audioRef}
        src={music.src || undefined}
        loop={loop}
        onTimeUpdate={onTime}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => !loop && setPlaying(false)}
      />

      <div className="glass overflow-hidden rounded-3xl">
        {/* Header */}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="flex w-full items-center gap-3 px-4 py-3"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky">
            <Music2 className="h-4 w-4 text-white" />
            {playing && (
              <span className="absolute inset-0 animate-ping rounded-full bg-sky/40" />
            )}
          </span>
          <span className="min-w-0 flex-1 text-left">
            <span className="block truncate text-sm font-medium">{music.title}</span>
            <span className="block truncate text-xs text-silver/60">{music.artist}</span>
          </span>
          <ChevronDown
            className={`h-4 w-4 text-silver/60 transition-transform ${collapsed ? '' : 'rotate-180'}`}
          />
        </button>

        <AnimatePresence initial={false}>
          {!collapsed && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="px-4 pb-4"
            >
              {!music.src && (
                <p className="mb-3 rounded-xl bg-white/5 px-3 py-2 text-[11px] leading-relaxed text-silver/60">
                  🎵 Add your song in <code className="text-sky">data.js → music.src</code>
                </p>
              )}

              {/* Progress */}
              <input
                type="range"
                min={0}
                max={duration || 0}
                value={progress}
                onChange={onScrub}
                className="h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-sky"
                aria-label="Seek"
              />
              <div className="mt-1 flex justify-between text-[10px] text-silver/50">
                <span>{fmt(progress)}</span>
                <span>{fmt(duration)}</span>
              </div>

              {/* Controls */}
              <div className="mt-3 flex items-center justify-between">
                <button
                  onClick={togglePlay}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-sky text-white shadow-glow"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 translate-x-[1px]" />}
                </button>

                <button
                  onClick={() => setMuted((m) => !m)}
                  className={`rounded-full p-2 ${muted ? 'text-blush' : 'text-silver/70'} hover:text-white`}
                  aria-label="Mute"
                >
                  {muted ? <VolumeX className="h-5 w-5" /> : <Volume2 className="h-5 w-5" />}
                </button>

                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.01}
                  value={volume}
                  onChange={(e) => setVolume(Number(e.target.value))}
                  className="h-1 w-16 cursor-pointer appearance-none rounded-full bg-white/15 accent-sky"
                  aria-label="Volume"
                />

                <button
                  onClick={() => setLoop((l) => !l)}
                  className={`rounded-full p-2 ${loop ? 'text-sky' : 'text-silver/50'} hover:text-white`}
                  aria-label="Loop"
                  title="Loop"
                >
                  <Repeat className="h-5 w-5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  )
})

export default MusicPlayer
