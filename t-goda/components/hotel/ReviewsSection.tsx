import type { Review } from '@/types'
import StarRating from '@/components/ui/StarRating'

interface ReviewsSectionProps {
  reviews: Review[]
  reviewCount: number
}

export default function ReviewsSection({ reviews, reviewCount }: ReviewsSectionProps) {
  return (
    <section className="mb-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-bold">Guest Reviews</h2>
        <button className="text-primary text-sm font-medium hover:underline">
          Read all {reviewCount.toLocaleString()} reviews
        </button>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {reviews.map((review) => (
          <div key={review.id} className="bg-white border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-1">
              <StarRating count={review.rating} />
              <span className="text-[11px] text-gray-400">{review.date}</span>
            </div>

            <p className="text-xs text-gray-700 leading-relaxed mt-2.5 mb-3 line-clamp-2">
              {review.text}
            </p>

            <div className="flex items-center gap-2 mt-2.5 pt-2.5 border-t border-gray-100">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold text-white flex-shrink-0 ${review.avatarColor}`}
              >
                {review.initials}
              </div>
              <div>
                <p className="text-[13px] font-medium leading-none">{review.author}</p>
                <p className="text-[11px] text-gray-500 mt-0.5">{review.country}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
