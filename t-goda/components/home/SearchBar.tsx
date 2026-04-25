'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { motion } from 'framer-motion'

export default function SearchBar() {
  const router = useRouter()
  const [destination, setDestination] = useState('Bali, Indonesia')
  const [checkIn, setCheckIn] = useState<Date | null>(new Date('2024-10-12'))
  const [checkOut, setCheckOut] = useState<Date | null>(new Date('2024-10-18'))

  const handleSearch = () => {
    const params = new URLSearchParams({
      destination,
      checkIn: checkIn?.toISOString() ?? '',
      checkOut: checkOut?.toISOString() ?? '',
    })
    router.push(`/search?${params.toString()}`)
  }

  return (
    <motion.div
      className="bg-white rounded-lg flex items-center overflow-visible shadow-md"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      {/* Destination */}
      <div className="flex items-center gap-2 px-4 flex-1 border-r border-gray-200 h-12">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        <input
          type="text"
          placeholder="Where to next?"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          className="border-none outline-none text-sm text-gray-800 w-full font-sans placeholder-gray-400 bg-transparent"
        />
      </div>

      {/* Date pickers */}
      <div className="flex items-center gap-1 px-4 h-12 border-r border-gray-200 text-sm text-gray-800">
        <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <DatePicker
          selected={checkIn}
          onChange={(date) => setCheckIn(date)}
          selectsStart
          startDate={checkIn}
          endDate={checkOut}
          minDate={new Date()}
          placeholderText="Check-in"
          dateFormat="dd MMM"
          className="border-none outline-none text-sm w-[72px] cursor-pointer bg-transparent font-sans"
        />
        <span className="text-gray-400 mx-0.5">–</span>
        <DatePicker
          selected={checkOut}
          onChange={(date) => setCheckOut(date)}
          selectsEnd
          startDate={checkIn}
          endDate={checkOut}
          minDate={checkIn ?? new Date()}
          placeholderText="Check-out"
          dateFormat="dd MMM"
          className="border-none outline-none text-sm w-[72px] cursor-pointer bg-transparent font-sans"
        />
      </div>

      {/* Search Button */}
      <button
        onClick={handleSearch}
        className="bg-primary hover:bg-primary-dark text-white h-12 px-6 text-sm font-semibold flex items-center gap-1.5 flex-shrink-0 transition-colors rounded-r-lg"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
        </svg>
        Search
      </button>
    </motion.div>
  )
}