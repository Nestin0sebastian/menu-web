import { useState } from 'react'
import { FALLBACK_FOOD_IMAGE } from '../../utils/menuItem'

interface FoodImageProps {
  src: string
  alt: string
  className?: string
}

export function FoodImage({ src, alt, className = '' }: FoodImageProps) {
  const [imgSrc, setImgSrc] = useState(src || FALLBACK_FOOD_IMAGE)
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-charcoal-light ${className}`}>
      {!loaded && (
        <div className="absolute inset-0 animate-pulse bg-charcoal-light" />
      )}
      <img
        src={imgSrc}
        alt={alt}
        loading="lazy"
        decoding="async"
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (imgSrc !== FALLBACK_FOOD_IMAGE) {
            setImgSrc(FALLBACK_FOOD_IMAGE)
            setLoaded(false)
          }
        }}
        className={`h-full w-full object-cover transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  )
}
