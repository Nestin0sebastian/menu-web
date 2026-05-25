import { motion } from 'framer-motion'
import { UtensilsCrossed } from 'lucide-react'
import { useEffect } from 'react'

interface IntroAnimationProps {
  onComplete: () => void
  restaurantName: string
}

export function IntroAnimation({ onComplete, restaurantName }: IntroAnimationProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-warm-black px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: 'blur(12px)' }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(232,168,106,0.06)_0%,transparent_60%)]" />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="relative"
      >
        <motion.div
          className="flex h-24 w-24 items-center justify-center rounded-full glass-panel glow-gold"
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <UtensilsCrossed className="h-10 w-10 text-gold/80" strokeWidth={1} />
        </motion.div>

        <motion.div
          className="absolute -inset-4 rounded-full border border-gold/10"
          animate={{ scale: [1, 1.05, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </motion.div>

      <motion.h1
        className="font-display mt-12 text-center text-4xl text-gradient-gold md:text-5xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
      >
        Welcome
      </motion.h1>

      <motion.p
        className="mt-4 max-w-sm text-center text-lg text-cream/70"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.8 }}
      >
        {restaurantName}
      </motion.p>

      <motion.p
        className="mt-2 text-sm tracking-widest text-gold/60 uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        Curated for you
      </motion.p>
    </motion.div>
  )
}
