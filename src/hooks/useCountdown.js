import { useEffect, useState } from 'react'

/**
 * Returns how much time has passed since the anniversary date,
 * broken into days / hours / minutes / seconds, updating live.
 * @param {string} startDate - ISO date string (YYYY-MM-DD)
 */
export function useCountdown(startDate) {
  const compute = () => {
    const start = new Date(startDate).getTime()
    const diff = Math.max(0, Date.now() - start)
    const days = Math.floor(diff / 86400000)
    const hours = Math.floor((diff % 86400000) / 3600000)
    const minutes = Math.floor((diff % 3600000) / 60000)
    const seconds = Math.floor((diff % 60000) / 1000)
    return { days, hours, minutes, seconds }
  }

  const [time, setTime] = useState(compute)

  useEffect(() => {
    const id = setInterval(() => setTime(compute), 1000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate])

  return time
}
