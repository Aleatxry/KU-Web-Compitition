import Link from 'next/link'
import Image from 'next/image'
import { destinations } from '@/data/mock'
import Badge from '@/components/ui/Badge'

export default function TrendingDestinations() {
  return (
    <section className="max-w-[1200px] mx-auto px-10 pb-12">
      <div className="flex items-baseline justify-between mb-2">
        <h2 className="text-[22px] font-bold">Trending Destinations</h2>
        <Link href="/search" className="text-primary text-sm font-medium hover:underline">
          View all
        </Link>
      </div>
      <p className="text-[13px] text-gray-500 mb-5">Handpicked favorites for your next adventure</p>

      <div className="grid grid-cols-4 gap-4">
        {destinations.map((dest) => (
          <Link key={dest.id} href="/search" className="group rounded-xl overflow-hidden cursor-pointer block">
            <div className="relative h-[400px] overflow-hidden">
              <Image
                src={dest.imageUrl}
                alt={dest.city}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 1200px) 25vw"
              />
              {dest.badge && (
                <div className="absolute top-2.5 left-2.5">
                  <Badge variant="top">{dest.badge}</Badge>
                </div>
              )}
            </div>
            <div className="pt-2.5 pb-1">
              <h4 className="text-sm font-semibold">
                {dest.city}, {dest.country}
              </h4>
              <p className="text-xs text-gray-500">
                Starting from{' '}
                <span className="text-primary font-semibold">${dest.startingFrom}</span>
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
