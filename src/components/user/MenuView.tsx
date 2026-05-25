import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useMenu } from '../../context/MenuContext'
import type { MenuCategory, MenuItem } from '../../types'
import { CategoryNav } from './CategoryNav'
import { FoodCard } from './FoodCard'
import { FoodDetailModal } from './FoodDetailModal'

interface MenuViewProps {
  activeCategory: MenuCategory
  onCategoryChange: (cat: MenuCategory) => void
}

export function MenuView({ activeCategory, onCategoryChange }: MenuViewProps) {
  const { restaurant, getByCategory } = useMenu()
  const items = getByCategory(activeCategory)
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!headerRef.current) return
    gsap.fromTo(
      headerRef.current,
      { opacity: 0, y: 16 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    )
  }, [])

  useEffect(() => {
    setSelectedItem(null)
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [activeCategory])

  const handleCategoryChange = (cat: MenuCategory) => {
    if (cat !== activeCategory) onCategoryChange(cat)
  }

  return (
    <div className="min-h-dvh bg-warm-black pb-6">
      <div
        ref={headerRef}
        className="relative overflow-hidden px-4 pt-10 pb-6 md:px-6 md:pt-14"
      >
        <div className="absolute top-0 right-0 h-64 w-64 rounded-full bg-orange-glow/5 blur-3xl" />
        <p className="text-xs tracking-[0.4em] text-gold/70 uppercase">
          {restaurant.location}
        </p>
        <h1 className="font-display mt-2 text-4xl text-gradient-gold md:text-5xl">
          {restaurant.name}
        </h1>
        <p className="mt-2 text-cream/50">{restaurant.tagline}</p>
      </div>

      <div className="sticky top-0 z-30 px-4 md:px-6">
        <CategoryNav active={activeCategory} onChange={handleCategoryChange} />
      </div>

      <section
        ref={sectionRef}
        className="px-4 py-8 md:px-6 md:py-10"
      >
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2 className="font-display text-2xl text-cream/90">{activeCategory}</h2>
          <p className="shrink-0 text-xs tracking-wider text-cream/40 uppercase">
            {items.length} {items.length === 1 ? 'dish' : 'dishes'}
          </p>
        </div>

        {items.length === 0 ? (
          <p className="py-16 text-center text-cream/40">
            No items available in this category.
          </p>
        ) : (
          <div
            key={activeCategory}
            className="grid grid-cols-1 gap-5 min-w-0 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3"
          >
            {items.map((item, i) => (
              <FoodCard
                key={item.id}
                item={item}
                index={i}
                onSelect={setSelectedItem}
              />
            ))}
          </div>
        )}
      </section>

      <footer className="border-t border-gold/10 px-4 py-10 text-center md:px-6">
        <p className="text-xs tracking-widest text-cream/30 uppercase">
          {restaurant.name} · Digital Menu
        </p>
      </footer>

      <FoodDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  )
}
