interface StarRatingProps {
  count: number
  max?: number
  size?: 'sm' | 'md'
}

export default function StarRating({ count, max = 5, size = 'sm' }: StarRatingProps) {
  const sizeClass = size === 'sm' ? 'text-xs' : 'text-sm'
  return (
    <div className={`flex gap-px ${sizeClass} text-star`}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i}>{i < count ? '★' : '☆'}</span>
      ))}
    </div>
  )
}
