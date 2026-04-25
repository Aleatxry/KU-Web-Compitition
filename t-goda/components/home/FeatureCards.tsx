'use client'

import { motion } from 'framer-motion'

const features = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="#4F46E5" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
    bg: 'bg-indigo-50',
    title: 'Best Price Guarantee',
    desc: "Find a lower price? We'll match it and give you a voucher for your next trip.",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="#D97706" strokeWidth={2} viewBox="0 0 24 24">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.07 3.4 2 2 0 0 1 3 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16z" />
      </svg>
    ),
    bg: 'bg-amber-50',
    title: '24/7 Global Support',
    desc: 'Our world-class support team is here to help you anywhere, anytime in 40+ languages.',
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="#059669" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    bg: 'bg-green-50',
    title: 'Flexible Booking',
    desc: 'Life happens. Most of our properties offer free cancellation for peace of mind.',
  },
]

export default function FeatureCards() {
  return (
    <div className="max-w-[1200px] mx-auto px-10 grid grid-cols-3 gap-5 my-10">
      {features.map((f, i) => (
        <motion.div
          key={f.title}
          className="bg-[#f8f9fb] rounded-xl p-6 text-center hover:shadow-md transition-shadow"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.15, duration: 0.5 }}
          whileHover={{ y: -4 }}
        >
          <div className={`w-12 h-12 rounded-full ${f.bg} flex items-center justify-center mx-auto mb-3`}>
            {f.icon}
          </div>
          <h3 className="text-[15px] font-semibold mb-2">{f.title}</h3>
          <p className="text-[13px] text-gray-500 leading-relaxed">{f.desc}</p>
        </motion.div>
      ))}
    </div>
  )
}