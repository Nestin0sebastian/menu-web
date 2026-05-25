import { motion } from 'framer-motion'
import { Code2, Lock, Mail } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { DEMO_CREDENTIALS } from '../../data/initialData'

interface DevLoginProps {
  onSuccess: () => void
}

export function DevLogin({ onSuccess }: DevLoginProps) {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    if (login(email, password, 'developer')) {
      onSuccess()
    } else {
      setError('Invalid developer credentials.')
    }
  }

  const fillDemo = () => {
    setEmail(DEMO_CREDENTIALS.developer.email)
    setPassword(DEMO_CREDENTIALS.developer.password)
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-warm-black px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(232,168,106,0.05)_0%,transparent_50%)]" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md glass-panel rounded-3xl p-8 md:p-10"
      >
        <div className="flex items-center gap-2 text-gold/80">
          <Code2 className="h-5 w-5" />
          <p className="text-xs tracking-[0.35em] uppercase">Developer Master</p>
        </div>
        <h1 className="font-display mt-2 text-3xl text-cream">Control Panel</h1>
        <p className="mt-2 text-sm text-cream/50">Full platform access</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="mb-2 block text-xs tracking-wider text-cream/50 uppercase">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/50" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gold/15 bg-charcoal/50 py-3.5 pr-4 pl-11 text-cream outline-none transition focus:border-gold/40"
                required
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs tracking-wider text-cream/50 uppercase">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/50" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-gold/15 bg-charcoal/50 py-3.5 pr-4 pl-11 text-cream outline-none transition focus:border-gold/40"
                required
              />
            </div>
          </div>

          {error && <p className="text-sm text-orange-glow">{error}</p>}

          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-gold/25 to-orange-glow/20 py-3.5 font-medium text-gold border border-gold/30 transition hover:from-gold/35"
          >
            Access Master Dashboard
          </button>

          <button
            type="button"
            onClick={fillDemo}
            className="w-full text-sm text-cream/40 hover:text-gold/80 transition"
          >
            Use demo credentials
          </button>
        </form>

        <Link
          to="/"
          className="mt-6 block text-center text-sm text-cream/40 hover:text-cream/70 transition"
        >
          ← Back to home
        </Link>
      </motion.div>
    </div>
  )
}
