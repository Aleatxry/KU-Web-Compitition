import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-t border-gray-200 py-10 px-10">
      <div className="max-w-[1200px] mx-auto grid grid-cols-[1fr_auto_auto_auto] gap-12">
        <div>
          <p className="text-xl font-bold text-gray-900 mb-2">T-Goda</p>
          <p className="text-xs text-gray-500 leading-relaxed max-w-[220px]">
            Making world travel accessible, affordable, and delightful for everyone since 2024. Your journey starts here.
          </p>
          <p className="text-xs text-gray-400 mt-4 mb-3">© 2024 T-Goda Booking. All rights reserved.</p>
          <div className="flex gap-2">
            {['f', 'in', 't'].map((s) => (
              <button
                key={s}
                className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-xs text-gray-500 hover:bg-gray-50 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {[
          {
            title: 'Company',
            links: ['About Us', 'Careers'],
          },
          {
            title: 'Support',
            links: ['Support', 'Mobile App'],
          },
          {
            title: 'Legal',
            links: ['Privacy Policy', 'Terms of Service'],
          },
        ].map((col) => (
          <div key={col.title}>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">{col.title}</h4>
            {col.links.map((link) => (
              <Link
                key={link}
                href="#"
                className="block text-xs text-gray-500 hover:text-gray-800 mb-2 transition-colors"
              >
                {link}
              </Link>
            ))}
          </div>
        ))}
      </div>
    </footer>
  )
}
