'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { label: 'Hotels', href: '/' },
  { label: 'Flights', href: '/flights' },
  { label: 'Bundles', href: '/bundles' },
  { label: 'Activities', href: '/activities' },
]

export default function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 h-14 flex items-center">
      <div className="max-w-[1200px] w-full mx-auto px-10 flex items-center gap-8">
        <Link href="/" className="text-xl font-bold text-gray-900 flex-shrink-0">
          T-<span className="text-primary">Goda</span>
        </Link>

        <div className="flex gap-7">
          {navLinks.map((link) => {
            const isActive = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary border-b-2 border-primary pb-0.5'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {link.label}
              </Link>
            )
          })}
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <button className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">
            Sign In
          </button>
          <button className="bg-primary hover:bg-primary-dark text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            Create Account
          </button>
        </div>
      </div>
    </nav>
  )
}
