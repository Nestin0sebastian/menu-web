import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import type { MenuItem } from '../../types'
import { formatPrice } from '../../utils/menuItem'
import { FoodImage } from './FoodImage'

interface FoodCardProps {
  item: MenuItem
  index: number
  onSelect: (item: MenuItem) => void
}

export function FoodCard({ item, index, onSelect }: FoodCardProps) {
  if (!item?.id || !item?.name) return null

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: Math.min(index * 0.04, 0.35),
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group w-full min-w-0 text-left ${item.soldOut ? 'opacity-80' : ''}`}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="glass-card relative w-full overflow-hidden rounded-2xl text-left transition-shadow duration-300 hover:shadow-[0_16px_48px_rgba(0,0,0,0.45)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 active:scale-[0.99]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <FoodImage
            src={item.image}
            alt={item.name}
            className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-transparent to-transparent opacity-80" />

          <div className="absolute top-3 left-3 flex max-w-[85%] flex-wrap gap-2">
            <span
              className={`rounded-full px-2.5 py-1 text-[10px] font-medium tracking-wider uppercase backdrop-blur-md ${
                item.diet === 'veg'
                  ? 'bg-emerald-900/60 text-emerald-200 border border-emerald-500/30'
                  : 'bg-red-900/50 text-red-200 border border-red-500/30'
              }`}
            >
              {item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
            </span>
            {item.soldOut && (
              <span className="rounded-full border border-cream/20 bg-charcoal/90 px-2.5 py-1 text-[10px] font-medium tracking-wider text-cream/80 uppercase">
                Sold Out
              </span>
            )}
          </div>

          {item.chefRecommended && (
            <span className="absolute top-3 right-3 rounded-full border border-gold/25 bg-gold/10 px-2 py-0.5 text-[9px] tracking-wider text-gold uppercase backdrop-blur-sm">
              Chef&apos;s Pick
            </span>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display min-w-0 flex-1 text-xl leading-tight text-cream break-words">
              {item.name}
            </h3>
            <p className="shrink-0 font-display text-lg text-gold sm:text-xl">
              {formatPrice(item.price)}
            </p>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/55">
            {item.description}
          </p>
          <div className="mt-3 flex items-center gap-3 text-xs text-cream/40">
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-gold/80 text-gold/80" />
              {item.rating.toFixed(1)}
            </span>
            <span className="capitalize">{item.preparationStyle}</span>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-gold/0 transition-all duration-500 group-hover:ring-gold/15" />
      </button>
    </motion.article>
  )
}
