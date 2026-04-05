'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface StarRatingProps {
  rating: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  interactive?: boolean
  onChange?: (rating: number) => void
  className?: string
}

export function StarRating({
  rating,
  max = 5,
  size = 'md',
  interactive = false,
  onChange,
  className,
}: StarRatingProps) {
  const sizes = {
    sm: 12,
    md: 16,
    lg: 20,
  }
  const px = sizes[size]

  return (
    <div className={cn('flex gap-0.5', className)}>
      {Array.from({ length: max }).map((_, i) => (
        <button
          key={i}
          type={interactive ? 'button' : undefined}
          onClick={interactive && onChange ? () => onChange(i + 1) : undefined}
          className={cn(
            interactive && 'cursor-pointer hover:scale-110 transition-transform',
            !interactive && 'cursor-default'
          )}
          aria-label={interactive ? `Rate ${i + 1} stars` : undefined}
        >
          <Star
            width={px}
            height={px}
            className={cn(
              i < rating ? 'fill-amber-400 text-amber-400' : 'fill-transparent text-neutral-300'
            )}
          />
        </button>
      ))}
    </div>
  )
}
