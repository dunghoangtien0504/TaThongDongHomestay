import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  size?: number
}

export default function StarRating({ rating, size = 14 }: StarRatingProps) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          fill={i <= rating ? '#D4A017' : 'none'}
          stroke={i <= rating ? '#D4A017' : '#C2A57A'}
          strokeWidth={1.5}
        />
      ))}
    </div>
  )
}
