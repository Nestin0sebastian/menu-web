import { motion } from 'framer-motion'
import { Eye, EyeOff, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import { useMenu } from '../../context/MenuContext'
import { MenuPreview } from './MenuPreview'
import { OwnerSupportSection } from './OwnerSupportSection'

export function OwnerDashboard() {
  const { logout } = useAuth()
  const { items, updateItem, restaurant } = useMenu()

  return (
    <div className="min-h-dvh bg-warm-black">
      <header className="border-b border-gold/10 px-4 py-6 md:px-8">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <p className="text-xs tracking-[0.35em] text-gold/70 uppercase">
              Owner Dashboard
            </p>
            <h1 className="font-display mt-1 text-2xl text-cream md:text-3xl">
              {restaurant.name}
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-xl border border-gold/20 px-4 py-2 text-sm text-cream/70 transition hover:border-gold/40 hover:text-gold"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 md:px-8">
        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Total Items', value: items.length },
            {
              label: 'Visible',
              value: items.filter((i) => !i.hidden).length,
            },
            {
              label: 'Sold Out',
              value: items.filter((i) => i.soldOut).length,
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="glass-panel rounded-2xl p-5"
            >
              <p className="text-xs text-cream/50 uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="font-display mt-2 text-3xl text-gold">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="glass-panel overflow-hidden rounded-2xl">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-gold/10 text-xs tracking-wider text-cream/50 uppercase">
                      <th className="px-5 py-4">Item</th>
                      <th className="px-5 py-4">Price</th>
                      <th className="px-5 py-4">Visible</th>
                      <th className="px-5 py-4">Sold Out</th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((item, i) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className="border-b border-gold/5 hover:bg-charcoal/30 transition"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <img
                              src={item.image}
                              alt=""
                              className="h-10 w-10 rounded-lg object-cover"
                            />
                            <div>
                              <p className="text-cream">{item.name}</p>
                              <p className="text-xs text-cream/40">{item.category}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4">
                          <input
                            type="number"
                            min={0}
                            step={0.01}
                            value={item.price}
                            onChange={(e) =>
                              updateItem(item.id, {
                                price: parseFloat(e.target.value) || 0,
                              })
                            }
                            className="w-20 rounded-lg border border-gold/15 bg-charcoal/50 px-2 py-1.5 text-gold outline-none focus:border-gold/40"
                          />
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(item.id, { hidden: !item.hidden })
                            }
                            className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                              item.hidden
                                ? 'border-cream/20 text-cream/40'
                                : 'border-gold/30 text-gold bg-gold/10'
                            }`}
                            aria-label={item.hidden ? 'Show item' : 'Hide item'}
                          >
                            {item.hidden ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={() =>
                              updateItem(item.id, { soldOut: !item.soldOut })
                            }
                            className={`relative h-7 w-12 rounded-full transition ${
                              item.soldOut ? 'bg-orange-glow/40' : 'bg-charcoal-light'
                            }`}
                          >
                            <motion.span
                              layout
                              className={`absolute top-1 h-5 w-5 rounded-full bg-cream shadow ${
                                item.soldOut ? 'left-6' : 'left-1'
                              }`}
                              transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                            />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <OwnerSupportSection />
            <MenuPreview />
            <p className="text-xs text-cream/35 leading-relaxed">
              Owners can adjust prices, hide items, and mark sold out. Adding or
              deleting items requires developer access.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
