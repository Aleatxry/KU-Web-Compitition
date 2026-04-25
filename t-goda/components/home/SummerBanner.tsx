'use client'

import { motion } from 'framer-motion'

export default function SummerBanner() {
  return (
    <div className="max-w-[1200px] mx-auto px-10 mb-12">
      <motion.div
        className="bg-[#B91C3C] rounded-2xl px-12 py-10 flex items-center justify-between relative overflow-hidden"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="absolute right-52 -top-5 w-44 h-44 rounded-full bg-white/10" />
        <div className="absolute right-64 top-5 w-28 h-28 rounded-full bg-white/[0.06]" />

        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <h2 className="text-white text-[28px] font-bold mb-2 leading-tight">
            Summer Sales: Up to<br />40% Off!
          </h2>
          <p className="text-white/85 text-[13px] mb-5 max-w-xs">
            Exclusive member deals on flights and luxury hotels for your next summer getaway. Valid until Oct 31st.
          </p>
          <div className="flex gap-3">
            <motion.button
              className="bg-white text-[#B91C3C] text-[13px] font-semibold px-5 py-2.5 rounded-md hover:bg-gray-100 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Deals
            </motion.button>
            <motion.button
              className="bg-transparent text-white border-[1.5px] border-white text-[13px] font-semibold px-5 py-2.5 rounded-md hover:bg-white/10 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Join Club T-Goda
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          className="relative z-10 flex-shrink-0 w-64 h-40 rounded-xl overflow-hidden"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <img
            src="/picture/promotion.png"
            alt="Summ"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80'
            }}
          />
        </motion.div>
      </motion.div>
    </div>
  )
}