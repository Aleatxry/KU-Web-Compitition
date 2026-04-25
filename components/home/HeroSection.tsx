'use client'

import { motion } from 'framer-motion'
import SearchBar from './SearchBar'

export default function HeroSection() {
  return (
    <div className="relative h-[380px] flex items-center justify-center text-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/picture/Hpbg.png')",
          filter: 'brightness(0.55)',
        }}
      />
      <div className="relative z-10 text-white max-w-[600px] px-5">
        <motion.h1
          className="text-4xl font-bold leading-tight mb-2.5"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          Escape to Your Perfect Paradise
        </motion.h1>
        <motion.p
          className="text-[15px] opacity-90 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          Unlock exclusive prices on over 2 million properties and flights across the globe.
        </motion.p>
        <SearchBar />
      </div>
    </div>
  )
}