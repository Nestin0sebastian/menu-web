import { AnimatePresence, motion } from 'framer-motion'
import { HelpCircle, MessageCircle, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { OWNER_WHATSAPP_URL } from './OwnerSupportSection'

const ease = [0.22, 1, 0.36, 1] as const

export function OwnerSupportWidget() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    const onPointerDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  if (!mounted) return null

  return createPortal(
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 z-[9999] flex flex-col items-end gap-3 sm:bottom-8 sm:right-8"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label="Help and support"
            initial={{ opacity: 0, y: 12, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: 8, scale: 0.96, filter: 'blur(8px)' }}
            transition={{ duration: 0.4, ease }}
            className="glass-panel glow-gold w-[min(100vw-2.5rem,20rem)] overflow-hidden rounded-2xl border border-gold/25 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
          >
            <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-gold/10 to-transparent pointer-events-none" />

            <div className="relative p-5">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border border-gold/15 text-cream/50 transition hover:border-gold/35 hover:text-gold"
                aria-label="Close support panel"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <p className="text-xs tracking-[0.3em] text-gold/70 uppercase">
                Help & Support
              </p>
              <h3 className="font-display mt-2 pr-8 text-xl text-cream">
                Need Help?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/55">
                Need help managing your menu or dashboard? Our support team is
                available on WhatsApp.
              </p>
              <p className="mt-2 text-xs text-cream/35">
                Typical response within a few hours
              </p>

              <a
                href={OWNER_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#25D366]/35 bg-[#25D366]/20 py-3.5 text-sm font-medium text-[#9ae6b0] transition hover:border-[#25D366]/55 hover:bg-[#25D366]/30"
              >
                <MessageCircle className="h-5 w-5" strokeWidth={1.5} />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close help and support' : 'Open help and support'}
        aria-expanded={open}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.4 },
          scale: { duration: 0.4, ease },
          y: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.97 }}
        className={`group relative flex items-center gap-2 rounded-full glass-panel border border-gold/25 py-2.5 pr-3 pl-2 shadow-[0_8px_32px_rgba(0,0,0,0.45)] sm:pr-4 sm:pl-2.5 ${
          open ? 'ring-2 ring-gold/35' : ''
        }`}
      >
        <motion.span
          className="absolute inset-0 rounded-full border border-[#25D366]/25"
          animate={{
            scale: open ? 1 : [1, 1.04, 1],
            opacity: open ? 0.35 : [0.45, 0.15, 0.45],
          }}
          transition={{
            duration: open ? 0.3 : 2.5,
            repeat: open ? 0 : Infinity,
            ease: 'easeInOut',
          }}
        />
        <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
          {open ? (
            <X className="h-5 w-5" strokeWidth={1.5} />
          ) : (
            <HelpCircle className="h-5 w-5" strokeWidth={1.5} />
          )}
        </span>
        <span className="relative hidden pr-1 text-sm font-medium tracking-wide text-cream sm:inline">
          {open ? 'Close' : 'Help & Support'}
        </span>
      </motion.button>
    </div>,
    document.body,
  )
}
