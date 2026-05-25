import { motion } from 'framer-motion'
import { Headphones, MessageCircle } from 'lucide-react'

export const OWNER_WHATSAPP_URL =
  'https://wa.me/919778227886?text=' +
  encodeURIComponent(
    'Hello, I need help with my restaurant menu dashboard.',
  )

export function OwnerSupportSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel glow-gold relative overflow-hidden rounded-2xl border border-gold/20 p-5"
    >
      <div className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rounded-full bg-orange-glow/10 blur-2xl" />

      <div className="relative flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-gold/20 bg-gold/10">
          <Headphones className="h-5 w-5 text-gold" strokeWidth={1.5} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs tracking-[0.3em] text-gold/70 uppercase">
            Help & Support
          </p>
          <h3 className="font-display mt-1 text-xl text-cream">Need Help?</h3>
        </div>
      </div>

      <p className="relative mt-4 text-sm leading-relaxed text-cream/55">
        Need help managing your menu or dashboard? Our support team is available
        on WhatsApp.
      </p>
      <p className="relative mt-2 text-xs text-cream/35">
        Typical response within a few hours · +91 97782 27886
      </p>

      <a
        href={OWNER_WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="relative mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/35 bg-[#25D366]/20 py-3.5 text-sm font-medium text-[#9ae6b0] transition hover:border-[#25D366]/55 hover:bg-[#25D366]/30"
      >
        <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
        Chat on WhatsApp
      </a>
    </motion.section>
  )
}
