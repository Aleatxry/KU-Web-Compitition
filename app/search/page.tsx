'use client'

import { motion } from 'framer-motion'
import SearchHeader from '@/components/search/SearchHeader'
import FiltersSidebar from '@/components/search/FiltersSidebar'
import FlashDeals from '@/components/search/FlashDeals'
import HotelCard from '@/components/search/HotelCard'
import Pagination from '@/components/search/Pagination'
import { hotelResults } from '@/data/mock'

export default function SearchPage() {
  return (
    <>
      <SearchHeader />
      <div className="max-w-[1200px] mx-auto px-10 py-6 grid grid-cols-[220px_1fr] gap-6">

        {/* Sidebar */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <FiltersSidebar />
        </motion.div>

        {/* Results */}
        <div>
          <motion.div
            className="flex items-center justify-between mb-4"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h2 className="text-lg font-bold">245 properties in Bali</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Sort by:</span>
              <select className="border border-gray-200 rounded-md px-2.5 py-1 font-sans text-sm text-primary font-semibold focus:outline-none">
                <option>Recommended</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Rating</option>
              </select>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
          >
            <FlashDeals />
          </motion.div>

          {hotelResults.map((hotel, i) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1, duration: 0.4 }}
            >
              <HotelCard hotel={hotel} />
            </motion.div>
          ))}

          <Pagination />
        </div>
      </div>
    </>
  )
}