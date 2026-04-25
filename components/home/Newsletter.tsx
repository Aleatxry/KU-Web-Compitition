'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = () => {
    if (email) setSubscribed(true)
  }

  return (
    <div className="max-w-[1200px] mx-auto px-10 mb-14">
      <motion.div
        className="bg-gray-100 rounded-2xl p-10 text-center"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="w-12 h-12 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm"
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ delay: 1, duration: 0.6 }}
        >
          <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
        </motion.div>

        <h2 className="text-[22px] font-bold mb-2">Get Travel Deals Directly</h2>
        <p className="text-[13px] text-gray-500 mb-5">
          Subscribe to our newsletter and get early access to hidden gems and seasonal discounts. No spam, only adventure.
        </p>

        {subscribed ? (
          <motion.p
            className="text-primary font-semibold text-sm"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            ✓ You&apos;re subscribed! Check your inbox soon.
          </motion.p>
        ) : (
          <div className="flex max-w-[480px] mx-auto mb-2.5 rounded-lg overflow-hidden border border-gray-200">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSubscribe()}
              className="flex-1 px-4 py-3 text-[13px] border-none outline-none font-sans bg-white"
            />
            <motion.button
              onClick={handleSubscribe}
              className="bg-primary hover:bg-primary-dark text-white px-6 text-[13px] font-semibold transition-colors flex-shrink-0"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Subscribe Now
            </motion.button>
          </div>
        )}

        <p className="text-[11px] text-gray-400 mt-2">
          By subscribing, you agree to our Terms of Service and Privacy Policy
        </p>
      </motion.div>
    </div>
  )
}