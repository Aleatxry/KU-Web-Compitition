import Image from 'next/image'
import Link from 'next/link'
import Countdown from '@/components/ui/Countdown'
import StarRating from '@/components/ui/StarRating'
import { flashDeals } from '@/data/mock'

export default function FlashDeals() {
  return (
    <div className="border-[1.5px] border-primary rounded-xl overflow-hidden mb-4">
      {/* Header */}
      <div className="bg-red-50 px-4 py-2.5 flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-sm font-semibold text-crimson">
          <Image
            src="/picture/promotion.png"
            alt="flash"
            width={16}
            height={16}
            className="object-contain"
          />
          Flash Deals for You
        </div>
        <Countdown />
      </div>

      {/* Deal items */}
      {flashDeals.map((deal) => (
        <Link key={deal.id} href={`/hotels/${deal.id}`} className="flex border-t border-gray-200 hover:bg-gray-50 transition-colors">
          <div className="w-40 h-[120px] relative flex-shrink-0 overflow-hidden">
            <Image src={deal.imageUrl} alt={deal.name} fill className="object-cover transition-transform duration-500 hover:scale-105" sizes="160px" />
            {deal.discount && (
              <span className="absolute top-2 left-2 bg-crimson text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                {deal.discount}% OFF
              </span>
            )}
          </div>

          <div className="px-4 py-3.5 flex-1">
            <StarRating count={deal.stars} />
            <h3 className="text-[15px] font-semibold mt-0.5">{deal.name}</h3>
            <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              {deal.location} • {deal.sublocation}
            </p>
          </div>

          <div className="px-4 py-3.5 flex flex-col items-end justify-center gap-1.5 min-w-[140px]">
            {deal.originalPrice && (
              <span className="text-xs text-gray-400 line-through">${deal.originalPrice.toLocaleString()}</span>
            )}
            <span className="text-[22px] font-bold text-crimson">
              ${deal.pricePerNight}
              <span className="text-xs font-normal text-gray-500">/night</span>
            </span>
            <button className="bg-crimson hover:bg-crimson-dark text-white rounded-md px-4 py-1.5 text-[13px] font-semibold transition-colors">
              Claim
            </button>
          </div>
        </Link>
      ))}
    </div>
  )
}