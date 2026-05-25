import { motion } from 'framer-motion'
import { useMenu } from '../../context/MenuContext'
import { formatPrice } from '../../utils/menuItem'

export function MenuPreview() {
  const { visibleItems } = useMenu()
  const preview = visibleItems.filter((i) => !i.soldOut).slice(0, 4)

  return (
    <div className="glass-panel rounded-2xl p-5">
      <h3 className="text-xs tracking-[0.3em] text-gold/70 uppercase">
        Live Preview
      </h3>
      <p className="mt-1 text-sm text-cream/50">Customer view snapshot</p>

      <div className="mt-4 space-y-3">
        {preview.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className="flex items-center gap-3 rounded-xl bg-charcoal/40 p-2"
          >
            <img
              src={item.image}
              alt=""
              className="h-12 w-12 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm text-cream">{item.name}</p>
              <p className="text-xs text-gold">{formatPrice(item.price)}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
