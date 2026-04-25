'use client'

import { useEffect, useState } from 'react'

export default function Countdown() {
  const [time, setTime] = useState({ h: 8, m: 45, s: 12 })

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev
        s--
        if (s < 0) { s = 59; m-- }
        if (m < 0) { m = 59; h-- }
        if (h < 0) { h = 0; m = 0; s = 0 }
        return { h, m, s }
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [])

  const pad = (n: number) => String(n).padStart(2, '0')

  return (
    <div className="flex items-center gap-1 text-xs text-gray-500">
      <span>Ends in:</span>
      {[time.h, time.m, time.s].map((v, i) => (
        <span key={i} className="bg-gray-800 text-white rounded px-1.5 py-0.5 font-bold text-sm tabular-nums">
          {pad(v)}
        </span>
      ))}
    </div>
  )
}
