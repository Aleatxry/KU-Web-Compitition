'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const propertyTypes = ['Hotels', 'Resorts', 'Apartments', 'Villas']
const facilities = ['Free Wi-Fi', 'Swimming Pool', 'Fitness Center', 'Spa', 'Parking', 'Pet Friendly']
const reviewScores = ['Superb 9+', 'Very Good 8+', 'Good 7+']
const neighborhoods = ['Patong', 'Karon', 'Kata', 'Kamala']
const bedTypes = ['Single', 'Double', 'King']

export default function FiltersSidebar() {
  const [price, setPrice] = useState(500)
  const [stars5, setStars5] = useState(false)
  const [stars4, setStars4] = useState(false)

  return (
    <aside className="flex-shrink-0">
      <div className="flex items-center gap-1.5 text-[15px] font-semibold mb-4">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <line x1="4" y1="6" x2="20" y2="6" /><line x1="8" y1="12" x2="16" y2="12" /><line x1="11" y1="18" x2="13" y2="18" />
        </svg>
        Filters
      </div>

      {/* Price Range */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Price Range</h4>
        <div className="flex justify-between text-xs text-gray-500 mb-2">
          <span>$0</span>
          <span className="text-primary font-semibold">${price}</span>
          <span>$1000+</span>
        </div>
        <input
          type="range" min={0} max={1000} value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          className="w-full accent-primary h-1 cursor-pointer"
        />
      </div>

      {/* Property Type */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Property Type</h4>
        {propertyTypes.map((t) => (
          <label key={t} className="flex items-center gap-2 mb-2 cursor-pointer text-[13px] text-gray-700 hover:text-primary transition-colors">
            <input type="checkbox" className="accent-primary w-3.5 h-3.5" />
            {t}
          </label>
        ))}
      </div>

      {/* Star Rating */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Star Rating</h4>
        <label className="flex items-center gap-2 mb-2 cursor-pointer">
          <input type="checkbox" checked={stars5} onChange={(e) => setStars5(e.target.checked)} className="accent-primary w-3.5 h-3.5" />
          <span className="text-star text-sm">★★★★★</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" checked={stars4} onChange={(e) => setStars4(e.target.checked)} className="accent-primary w-3.5 h-3.5" />
          <span className="text-star text-sm">★★★★</span><span className="text-gray-300 text-sm">★</span>
        </label>
      </div>

      {/* Facilities */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Facilities</h4>
        {facilities.map((f) => (
          <label key={f} className="flex items-center gap-2 mb-2 cursor-pointer text-[13px] text-gray-700 hover:text-primary transition-colors">
            <input type="checkbox" className="accent-primary w-3.5 h-3.5" />
            {f}
          </label>
        ))}
      </div>

      {/* Review Score */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Review Score</h4>
        {reviewScores.map((s) => (
          <label key={s} className="flex items-center gap-2 mb-2 cursor-pointer text-[13px] text-gray-700 hover:text-primary transition-colors">
            <input type="checkbox" className="accent-primary w-3.5 h-3.5" />
            {s}
          </label>
        ))}
      </div>

      {/* Neighborhood */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Neighborhood</h4>
        {neighborhoods.map((n) => (
          <label key={n} className="flex items-center gap-2 mb-2 cursor-pointer text-[13px] text-gray-700 hover:text-primary transition-colors">
            <input type="checkbox" className="accent-primary w-3.5 h-3.5" />
            {n}
          </label>
        ))}
      </div>

      {/* Bed Type */}
      <div className="mb-5 pb-5 border-b border-gray-200">
        <h4 className="text-xs font-semibold mb-2.5">Bed Type</h4>
        {bedTypes.map((b) => (
          <label key={b} className="flex items-center gap-2 mb-2 cursor-pointer text-[13px] text-gray-700 hover:text-primary transition-colors">
            <input type="checkbox" className="accent-primary w-3.5 h-3.5" />
            {b}
          </label>
        ))}
      </div>

      {/* Map */}
      <motion.div
        className="bg-teal-100 rounded-lg h-[120px] flex items-end justify-center pb-3 overflow-hidden relative cursor-pointer mt-4"
        whileHover={{ scale: 1.02 }}
        transition={{ duration: 0.2 }}
      >
        <img
          src="/picture/map.jpg"
          alt="Map"
          className="absolute inset-0 w-full h-full object-cover opacity-70"
          onError={(e) => {
            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1524661135-423995f22d0b?w=300&q=60'
          }}
        />
        <button className="relative bg-white border border-gray-200 rounded-md px-3 py-1.5 text-xs font-medium flex items-center gap-1 shadow-sm">
          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <polygon points="3 11 22 2 13 21 11 13 3 11" />
          </svg>
          View on Map
        </button>
      </motion.div>
    </aside>
  )
}