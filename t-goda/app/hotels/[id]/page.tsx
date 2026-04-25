import Link from 'next/link'
import { hotelDetail } from '@/data/mock'
import PhotoGrid from '@/components/hotel/PhotoGrid'
import ScoreCard from '@/components/hotel/ScoreCard'
import RoomTable from '@/components/hotel/RoomTable'
import ReviewsSection from '@/components/hotel/ReviewsSection'
import StarRating from '@/components/ui/StarRating'

export default function HotelDetailPage() {
  const hotel = hotelDetail

  return (
    <div className="max-w-[1200px] mx-auto px-10 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-3.5">
        {['Home', 'Greece', 'Crete Hotels'].map((crumb) => (
          <span key={crumb} className="flex items-center gap-1.5">
            <Link href="/" className="hover:text-gray-800 transition-colors">{crumb}</Link>
            <span className="text-gray-300">›</span>
          </span>
        ))}
        <span className="text-gray-800 font-medium">{hotel.name}</span>
      </div>

      {/* Title row */}
      <div className="flex items-start justify-between mb-1.5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <StarRating count={hotel.stars} size="md" />
            <span className="bg-primary text-white text-[10px] font-semibold px-2 py-0.5 rounded">
              {hotel.badge}
            </span>
          </div>
          <h1 className="text-[22px] font-bold">{hotel.name}</h1>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <button className="border border-gray-200 bg-white rounded-md px-3.5 py-2 text-sm flex items-center gap-1.5 hover:bg-gray-50 transition-colors cursor-pointer">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
              <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
            </svg>
            Share
          </button>
          <button className="border border-gray-200 bg-white rounded-md px-3.5 py-2 text-sm flex items-center gap-1.5 hover:bg-gray-50 transition-colors cursor-pointer">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            Save
          </button>
          <button className="bg-crimson hover:bg-crimson-dark text-white rounded-md px-5 py-2 text-sm font-semibold transition-colors">
            Book Now
          </button>
        </div>
      </div>

      {/* Address */}
      <p className="text-sm text-gray-500 flex items-center gap-1 mb-4">
        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
        {hotel.address}
        <button className="text-primary font-medium hover:underline ml-1">Show on map</button>
      </p>

      {/* Photo Grid */}
      <PhotoGrid images={hotel.images} hotelName={hotel.name} />

      {/* Two column body */}
      <div className="grid grid-cols-[1fr_280px] gap-6 mb-8">
        {/* Left: Overview + Amenities */}
        <div>
          <h2 className="text-base font-semibold mb-2.5">Overview</h2>
          <p className="text-[13px] text-gray-500 leading-relaxed mb-5">{hotel.description}</p>

          <h3 className="text-sm font-semibold mb-3">Popular Amenities</h3>
          <div className="grid grid-cols-2 gap-2.5 mb-3.5">
            {hotel.amenities.map((amenity) => (
              <div key={amenity} className="flex items-center gap-2 text-[13px] text-gray-700">
                <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                {amenity}
              </div>
            ))}
          </div>
          <button className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
            See all 45 amenities
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        </div>

        {/* Right: Score + Map */}
        <div>
          <ScoreCard
            rating={hotel.rating}
            ratingLabel={hotel.ratingLabel}
            reviewCount={hotel.reviewCount}
            ratings={hotel.ratings}
          />

          {/* Map card */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="relative h-40">
              <img
                src="/picture/singapore.png"
                alt="Map"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="px-3 py-3">
              <h4 className="text-[13px] font-semibold">Near Spinalonga Island</h4>
              <p className="text-xs text-gray-500 mt-0.5">15 min walk to city center</p>
            </div>
          </div>
        </div>
      </div>

      {/* Room Table */}
      <RoomTable rooms={hotel.rooms} />

      {/* Reviews */}
      <ReviewsSection reviews={hotel.reviews} reviewCount={hotel.reviewCount} />
    </div>
  )
}
