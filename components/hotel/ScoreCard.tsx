interface ScoreCardProps {
  rating: number
  ratingLabel: string
  reviewCount: number
  ratings: {
    cleanliness: number
    service: number
    location: number
  }
}

export default function ScoreCard({ rating, ratingLabel, reviewCount, ratings }: ScoreCardProps) {
  const bars = [
    { label: 'Cleanliness', value: ratings.cleanliness },
    { label: 'Service', value: ratings.service },
    { label: 'Location', value: ratings.location },
  ]

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5 mb-3">
      <div className="flex items-center justify-between mb-3.5">
        <div>
          <p className="text-[15px] font-semibold">{ratingLabel}</p>
          <p className="text-xs text-gray-500">{reviewCount.toLocaleString()} verified reviews</p>
        </div>
        <div className="bg-primary text-white rounded-lg px-3 py-2 text-[32px] font-bold leading-none">
          {rating}
        </div>
      </div>

      {bars.map((b) => (
        <div key={b.label} className="mb-2">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-gray-700">{b.label}</span>
            <span className="font-medium">{b.value}</span>
          </div>
          <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full"
              style={{ width: `${(b.value / 10) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}
