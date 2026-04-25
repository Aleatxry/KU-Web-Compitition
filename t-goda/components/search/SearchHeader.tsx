'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'

export default function SearchHeader() {
  const router = useRouter()
  const [destination, setDestination] = useState('Bali, Indonesia')
  const [checkIn, setCheckIn] = useState<Date | null>(new Date('2024-10-12'))
  const [checkOut, setCheckOut] = useState<Date | null>(new Date('2024-10-19'))
  const [adults, setAdults] = useState(2)
  const [rooms, setRooms] = useState(1)

  const handleUpdate = () => {
    const params = new URLSearchParams({
      destination,
      checkIn: checkIn?.toISOString() ?? '',
      checkOut: checkOut?.toISOString() ?? '',
      adults: String(adults),
      rooms: String(rooms),
    })
    router.push(`/search?${params.toString()}`)
  }

  return (
    <motion.div
      className="bg-white border-b border-gray-200 py-4 px-10"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="max-w-[1200px] mx-auto flex gap-3 items-center">

        {/* Destination */}
        <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-lg px-3.5 py-2.5 bg-white hover:border-primary transition-colors">
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
          </svg>
          <div className="w-full">
            <p className="text-[10px] text-gray-500 font-medium leading-none mb-0.5">Destination</p>
            <input
              type="text"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="text-[13px] font-medium border-none outline-none w-full bg-transparent"
            />
          </div>
        </div>

        {/* Dates */}
        <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-lg px-3.5 py-2.5 bg-white hover:border-primary transition-colors">
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
          </svg>
          <div>
            <p className="text-[10px] text-gray-500 font-medium leading-none mb-0.5">Dates</p>
            <div className="flex items-center gap-1 text-[13px] font-medium">
              <DatePicker
                selected={checkIn}
                onChange={(date) => setCheckIn(date)}
                selectsStart
                startDate={checkIn}
                endDate={checkOut}
                minDate={new Date()}
                dateFormat="dd MMM yyyy"
                className="border-none outline-none text-[13px] font-medium w-[90px] cursor-pointer bg-transparent font-sans"
              />
              <span className="text-gray-400">–</span>
              <DatePicker
                selected={checkOut}
                onChange={(date) => setCheckOut(date)}
                selectsEnd
                startDate={checkIn}
                endDate={checkOut}
                minDate={checkIn ?? new Date()}
                dateFormat="dd MMM yyyy"
                className="border-none outline-none text-[13px] font-medium w-[90px] cursor-pointer bg-transparent font-sans"
              />
            </div>
          </div>
        </div>

        {/* Travelers */}
        <div className="flex-1 flex items-center gap-2 border border-gray-200 rounded-lg px-3.5 py-2.5 bg-white hover:border-primary transition-colors">
          <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <div>
            <p className="text-[10px] text-gray-500 font-medium leading-none mb-0.5">Travelers</p>
            <div className="flex items-center gap-2 text-[13px] font-medium">
              <button onClick={() => setAdults(Math.max(1, adults - 1))} className="text-gray-400 hover:text-primary w-4 text-center">−</button>
              <span>{adults} Adult{adults > 1 ? 's' : ''}</span>
              <button onClick={() => setAdults(adults + 1)} className="text-gray-400 hover:text-primary w-4 text-center">+</button>
              <span className="text-gray-300">·</span>
              <button onClick={() => setRooms(Math.max(1, rooms - 1))} className="text-gray-400 hover:text-primary w-4 text-center">−</button>
              <span>{rooms} Room{rooms > 1 ? 's' : ''}</span>
              <button onClick={() => setRooms(rooms + 1)} className="text-gray-400 hover:text-primary w-4 text-center">+</button>
            </div>
          </div>
        </div>

        <motion.button
          onClick={handleUpdate}
          className="bg-primary hover:bg-primary-dark text-white px-6 py-3 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          Update Search
        </motion.button>
      </div>
    </motion.div>
  )
}