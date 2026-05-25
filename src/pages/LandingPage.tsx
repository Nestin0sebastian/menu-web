import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChefHat, LayoutDashboard, QrCode, Shield } from 'lucide-react'

const phases = [
  {
    to: '/menu',
    icon: QrCode,
    title: 'Customer Menu',
    desc: 'Premium QR dining experience for guests',
    accent: 'from-gold/20 to-transparent',
  },
  {
    to: '/owner',
    icon: LayoutDashboard,
    title: 'Owner Dashboard',
    desc: 'Manage prices, visibility & availability',
    accent: 'from-orange-glow/15 to-transparent',
  },
  {
    to: '/developer',
    icon: Shield,
    title: 'Developer Master',
    desc: 'Full platform control & analytics',
    accent: 'from-gold/10 to-charcoal-light/50',
  },
]

export function LandingPage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-warm-black px-4 py-16 md:px-8">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(201,169,98,0.1)_0%,transparent_55%)]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-orange-glow/5 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto max-w-4xl text-center"
      >
        <motion.div
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-2xl glass-panel glow-gold"
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChefHat className="h-8 w-8 text-gold" strokeWidth={1.2} />
        </motion.div>

        <p className="text-xs tracking-[0.45em] text-gold/80 uppercase">
          Luxury Restaurant Platform
        </p>
        <h1 className="font-display mt-4 text-5xl text-gradient-gold md:text-6xl">
          Maison Éclat
        </h1>
        <p className="mx-auto mt-4 max-w-md text-cream/55 leading-relaxed">
          A refined digital menu ecosystem — elegant for guests, simple for
          owners, powerful for developers.
        </p>
      </motion.div>

      <div className="relative mx-auto mt-16 grid max-w-4xl gap-5 md:grid-cols-3">
        {phases.map((phase, i) => (
          <motion.div
            key={phase.to}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
          >
            <Link
              to={phase.to}
              className="group block glass-panel rounded-2xl p-6 transition hover:border-gold/25"
            >
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${phase.accent} border border-gold/10`}
              >
                <phase.icon className="h-6 w-6 text-gold/90" strokeWidth={1.3} />
              </div>
              <h2 className="font-display text-xl text-cream group-hover:text-gold transition">
                {phase.title}
              </h2>
              <p className="mt-2 text-sm text-cream/45 leading-relaxed">
                {phase.desc}
              </p>
              <span className="mt-4 inline-block text-xs tracking-widest text-gold/60 uppercase group-hover:text-gold transition">
                Enter →
              </span>
            </Link>
          </motion.div>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="relative mx-auto mt-16 max-w-lg text-center text-xs text-cream/30 leading-relaxed"
      >
        Demo: Owner — owner@maison.com / owner123 · Developer — dev@luxury.com /
        dev123
      </motion.p>
    </div>
  )
}
