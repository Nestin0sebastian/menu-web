import { motion } from 'framer-motion'
import { MENU_CATEGORIES } from '../../data/categories'
import type { MenuCategory } from '../../types'

interface CategoryNavProps {
  active: MenuCategory
  onChange: (category: MenuCategory) => void
}

export function CategoryNav({ active, onChange }: CategoryNavProps) {
  return (
    <nav className="sticky top-0 z-30 -mx-4 border-b border-gold/10 bg-warm-black/80 px-4 py-4 backdrop-blur-xl md:-mx-6 md:px-6">
      <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {MENU_CATEGORIES.map((cat) => {
          const isActive = active === cat
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChange(cat)}
              className="relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-colors"
            >
              {isActive && (
                <motion.span
                  layoutId="category-pill"
                  className="absolute inset-0 rounded-full bg-gold/15 border border-gold/25"
                  transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                />
              )}
              <span
                className={`relative z-10 ${
                  isActive ? 'text-gold' : 'text-cream/50 hover:text-cream/80'
                }`}
              >
                {cat}
              </span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
