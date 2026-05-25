import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { MENU_CATEGORIES } from '../../data/categories'
import { useMenu } from '../../context/MenuContext'
import type { MenuCategory } from '../../types'
import { LoadingScreen } from '../../components/user/LoadingScreen'
import { IntroAnimation } from '../../components/user/IntroAnimation'
import { MenuView } from '../../components/user/MenuView'

type Phase = 'loading' | 'intro' | 'menu'

export function UserMenuPage() {
  const { restaurant } = useMenu()
  const [phase, setPhase] = useState<Phase>('loading')
  const [category, setCategory] = useState<MenuCategory>(MENU_CATEGORIES[0])

  return (
    <>
      <AnimatePresence mode="wait">
        {phase === 'loading' && (
          <LoadingScreen key="load" onComplete={() => setPhase('intro')} />
        )}
        {phase === 'intro' && (
          <IntroAnimation
            key="intro"
            restaurantName={restaurant.name}
            onComplete={() => setPhase('menu')}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === 'menu' && (
          <motion.div
            key="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <MenuView activeCategory={category} onCategoryChange={setCategory} />
          </motion.div>
        )}
      </AnimatePresence>

    </>
  )
}
