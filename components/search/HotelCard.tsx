'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import StarRating from '@/components/ui/StarRating'
import type { Hotel } from '@/types'

interface HotelCardProps {
  hotel: Hotel
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.01, boxShadow: '0 8px 24px rgba(0,0,0,0.10)' }}
      transition={{ duration: 0.2 }}
      className="mb-3.5 rounded-xl overflow-hidden"
    >
      <Link
        href={`/hotels/${hotel.id}`}
        className="bg-white border border-gray-200 rounded-xl overflow-hidden flex hover:shadow-md transition-shadow"
      >
        {/* Image */}
        <div className="w-[220px] h-[180px] relative flex-shrink-0 overflow-hidden">
          <Image
            src={hotel.imageUrl}
            alt={hotel.name}
            fill
            className="object-cover transition-transform duration-500 hover:scale-105"
            sizes="220px"
          />
          {hotel.badge && (
            <div className="absolute top-2.5 left-2.5 bg-white border border-gray-200 rounded-md px-2.5 py-1 text-[11px] font-semibold flex items-center gap-1 shadow-sm">
              <svg className="w-3 h-3 text-primary" fill="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
              </svg>
              {hotel.badge}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="px-4 py-4 flex-1">
          <StarRating count={hotel.stars} />
          <h3 className="text-[16px] font-bold mt-0.5 mb-1">{hotel.name}</h3>
          <p className="text-xs text-gray-500 flex items-center gap-1 mb-2">
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
            </svg>
            {hotel.location} • {hotel.sublocation}
          </p>

          <div className="flex gap-2 flex-wrap mb-3">
            {hotel.amenities.map((a) => (
              <span key={a} className="bg-gray-100 rounded px-2.5 py-1 text-[11px] text-gray-500 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {a}
              </span>
            ))}
          </div>

          {hotel.urgent && (
            <p className="text-xs text-crimson font-medium">{hotel.urgent}</p>
          )}
        </div>

        {/* Right: Price & Rating */}
        <div className="px-4 py-4 flex flex-col items-end justify-between min-w-[160px] border-l border-gray-200">
          <div className="text-right">
            <div className="bg-primary text-white rounded-lg px-2.5 py-1 text-sm font-bold inline-block mb-1">
              {hotel.rating}
            </div>
            <p className="text-xs font-semibold text-gray-800">{hotel.ratingLabel}</p>
            <p className="text-[10px] text-gray-400">{hotel.reviewCount.toLocaleString()} reviews</p>
          </div>
          <div className="text-right">
            {hotel.originalPrice && (
              <p className="text-xs text-gray-400 line-through">${hotel.originalPrice}</p>
            )}
            <p className="text-xl font-bold">
              ${hotel.pricePerNight}
              <span className="text-[11px] font-normal text-gray-500">/night</span>
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 bg-crimson hover:bg-crimson-dark text-white rounded-lg py-2 px-4 text-[13px] font-semibold w-full transition-colors"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}