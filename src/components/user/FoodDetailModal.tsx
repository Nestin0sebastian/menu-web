import { AnimatePresence, motion } from 'framer-motion'
import {
  ChefHat,
  Flame,
  Leaf,
  Star,
  UtensilsCrossed,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import type { MenuItem } from '../../types'
import { formatPrice } from '../../utils/menuItem'
import { FoodImage } from './FoodImage'

interface FoodDetailModalProps {
  item: MenuItem | null
  onClose: () => void
}

const ease = [0.22, 1, 0.36, 1] as const

const stagger = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.08 + i * 0.05, duration: 0.5, ease },
  }),
}

function SpiceDots({ level }: { level: MenuItem['spiceLevel'] }) {
  const count =
    level === 'none' ? 0 : level === 'mild' ? 1 : level === 'medium' ? 2 : 3
  return (
    <div className="flex gap-1">
      {[1, 2, 3].map((i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${
            i <= count ? 'bg-orange-glow' : 'bg-cream/20'
          }`}
        />
      ))}
    </div>
  )
}

export function FoodDetailModal({ item, onClose }: FoodDetailModalProps) {
  useEffect(() => {
    if (!item) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease }}
        >
          <motion.button
            type="button"
            aria-label="Close details"
            className="absolute inset-0 bg-warm-black/75 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="food-modal-title"
            className="relative z-10 flex max-h-[92dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl glass-panel glow-gold sm:max-h-[88dvh] sm:rounded-3xl"
            initial={{ opacity: 0, y: 40, scale: 0.96, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 24, scale: 0.98, filter: 'blur(6px)' }}
            transition={{ duration: 0.45, ease }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="absolute top-0 right-0 left-0 h-32 bg-gradient-to-b from-orange-glow/10 to-transparent pointer-events-none" />

            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gold/25 bg-charcoal/80 text-cream/80 transition hover:border-gold/50 hover:text-gold"
              aria-label="Close"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <div className="overflow-y-auto overscroll-contain">
              <div className="relative aspect-[16/10] w-full shrink-0">
                <FoodImage
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent" />

                <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-[10px] font-medium tracking-wider uppercase backdrop-blur-md ${
                      item.diet === 'veg'
                        ? 'bg-emerald-900/70 text-emerald-100 border border-emerald-500/30'
                        : 'bg-red-900/60 text-red-100 border border-red-500/30'
                    }`}
                  >
                    {item.diet === 'veg' ? 'Veg' : 'Non-Veg'}
                  </span>
                  {item.soldOut && (
                    <span className="rounded-full border border-cream/25 bg-charcoal/90 px-3 py-1 text-[10px] font-medium tracking-wider text-cream uppercase">
                      Sold Out
                    </span>
                  )}
                  {item.chefRecommended && (
                    <span className="flex items-center gap-1 rounded-full border border-gold/30 bg-gold/15 px-3 py-1 text-[10px] font-medium tracking-wider text-gold uppercase">
                      <ChefHat className="h-3 w-3" />
                      Chef&apos;s Pick
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-6 px-5 pb-8 pt-5 sm:px-7">
                <motion.div custom={0} variants={stagger} initial="hidden" animate="show">
                  <p className="text-xs tracking-[0.35em] text-gold/70 uppercase">
                    {item.category}
                  </p>
                  <h2
                    id="food-modal-title"
                    className="font-display mt-2 text-3xl text-cream leading-tight"
                  >
                    {item.name}
                  </h2>
                  <div className="mt-3 flex flex-wrap items-center gap-4">
                    <p className="font-display text-2xl text-gold">
                      {formatPrice(item.price)}
                    </p>
                    <div className="flex items-center gap-1.5 text-sm text-cream/60">
                      <Star className="h-4 w-4 fill-gold text-gold" />
                      <span>{item.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-sm text-cream/45">{item.servingSize}</span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-cream/65">
                    {item.description}
                  </p>
                </motion.div>

                <motion.div
                  custom={1}
                  variants={stagger}
                  initial="hidden"
                  animate="show"
                  className="grid grid-cols-2 gap-3 sm:grid-cols-4"
                >
                  <div className="rounded-xl border border-gold/10 bg-charcoal/40 px-3 py-3">
                    <p className="text-[10px] tracking-wider text-cream/40 uppercase">
                      Calories
                    </p>
                    <p className="mt-1 text-sm text-cream/85">{item.calories} kcal</p>
                    <Flame className="mt-1 h-3.5 w-3.5 text-gold/50" />
                  </div>
                  <div className="rounded-xl border border-gold/10 bg-charcoal/40 px-3 py-3">
                    <p className="text-[10px] tracking-wider text-cream/40 uppercase">
                      Spice
                    </p>
                    <div className="mt-2">
                      <SpiceDots level={item.spiceLevel} />
                    </div>
                    <p className="mt-1 text-xs capitalize text-cream/60">{item.spiceLevel}</p>
                  </div>
                  <div className="rounded-xl border border-gold/10 bg-charcoal/40 px-3 py-3">
                    <p className="text-[10px] tracking-wider text-cream/40 uppercase">
                      Style
                    </p>
                    <p className="mt-1 text-sm capitalize text-cream/85 line-clamp-2">
                      {item.preparationStyle}
                    </p>
                    <UtensilsCrossed className="mt-1 h-3.5 w-3.5 text-gold/50" />
                  </div>
                  <div className="rounded-xl border border-gold/10 bg-charcoal/40 px-3 py-3">
                    <p className="text-[10px] tracking-wider text-cream/40 uppercase">
                      Serving
                    </p>
                    <p className="mt-1 text-sm text-cream/85 line-clamp-2">{item.servingSize}</p>
                    <Leaf className="mt-1 h-3.5 w-3.5 text-gold/50" />
                  </div>
                </motion.div>

                <motion.div custom={2} variants={stagger} initial="hidden" animate="show">
                  <h3 className="text-xs tracking-[0.3em] text-gold/70 uppercase">
                    Taste Profile
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {item.tasteProfile.map((taste) => (
                      <span
                        key={taste}
                        className="rounded-full border border-gold/15 bg-gold/5 px-3 py-1 text-xs capitalize text-cream/75"
                      >
                        {taste}
                      </span>
                    ))}
                  </div>
                </motion.div>

                <motion.div custom={3} variants={stagger} initial="hidden" animate="show">
                  <h3 className="text-xs tracking-[0.3em] text-gold/70 uppercase">
                    Ingredients
                  </h3>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.ingredients.map((ing) => (
                      <li
                        key={ing}
                        className="rounded-lg border border-cream/10 bg-charcoal/30 px-3 py-1.5 text-xs capitalize text-cream/60"
                      >
                        {ing}
                      </li>
                    ))}
                  </ul>
                </motion.div>

                {item.allergens && item.allergens.length > 0 && (
                  <motion.div custom={4} variants={stagger} initial="hidden" animate="show">
                    <p className="text-xs text-orange-glow/90">
                      Allergen notice: {item.allergens.join(', ')}
                    </p>
                  </motion.div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
