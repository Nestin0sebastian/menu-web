import { motion } from 'framer-motion'
import { LogOut, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useMenu } from '../../context/MenuContext'
import { MENU_CATEGORIES } from '../../data/categories'
import type { DietType, MenuCategory } from '../../types'
import { createDefaultMenuExtras } from '../../utils/menuItem'
import { AnalyticsCharts } from './AnalyticsCharts'

type Tab = 'menu' | 'restaurant' | 'owners' | 'analytics'

export function DevDashboard() {
  const { logout } = useAuth()
  const {
    items,
    restaurant,
    owners,
    updateItem,
    addItem,
    deleteItem,
    setRestaurant,
    addOwner,
    deleteOwner,
  } = useMenu()

  const [tab, setTab] = useState<Tab>('analytics')
  const [showForm, setShowForm] = useState(false)
  const [newItem, setNewItem] = useState({
    name: '',
    description: '',
    price: 0,
    category: 'Starters' as MenuCategory,
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
    diet: 'veg' as DietType,
  })
  const [newOwner, setNewOwner] = useState({
    email: '',
    password: '',
    name: '',
  })

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault()
    addItem({
      ...newItem,
      ...createDefaultMenuExtras(newItem.category, newItem.diet),
    })
    setShowForm(false)
    setNewItem({
      name: '',
      description: '',
      price: 0,
      category: 'Starters',
      image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80',
      diet: 'veg',
    })
  }

  const handleAddOwner = (e: React.FormEvent) => {
    e.preventDefault()
    addOwner({ ...newOwner, restaurantId: restaurant.id })
    setNewOwner({ email: '', password: '', name: '' })
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'analytics', label: 'Analytics' },
    { id: 'menu', label: 'Menu Items' },
    { id: 'restaurant', label: 'Restaurant' },
    { id: 'owners', label: 'Owners' },
  ]

  return (
    <div className="min-h-dvh bg-warm-black">
      <header className="sticky top-0 z-40 border-b border-gold/10 bg-warm-black/90 backdrop-blur-xl px-4 py-5 md:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.35em] text-gold/70 uppercase">
              Developer Master
            </p>
            <h1 className="font-display text-2xl text-cream md:text-3xl">
              Control Center
            </h1>
          </div>
          <button
            type="button"
            onClick={logout}
            className="flex items-center gap-2 rounded-xl border border-gold/20 px-4 py-2 text-sm text-cream/70 hover:text-gold transition"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>

        <nav className="mx-auto mt-5 flex max-w-7xl gap-2 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm transition ${
                tab === t.id
                  ? 'bg-gold/15 text-gold border border-gold/25'
                  : 'text-cream/50 hover:text-cream/80'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8">
        {tab === 'analytics' && <AnalyticsCharts />}

        {tab === 'menu' && (
          <div>
            <div className="mb-6 flex items-center justify-between">
              <h2 className="font-display text-xl text-cream">Menu Management</h2>
              <button
                type="button"
                onClick={() => setShowForm(!showForm)}
                className="flex items-center gap-2 rounded-xl bg-gold/15 px-4 py-2 text-sm text-gold border border-gold/25"
              >
                <Plus className="h-4 w-4" />
                Add Item
              </button>
            </div>

            {showForm && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                onSubmit={handleAddItem}
                className="mb-6 glass-panel rounded-2xl p-6 grid gap-4 sm:grid-cols-2"
              >
                <input
                  placeholder="Name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                  required
                />
                <input
                  placeholder="Description"
                  value={newItem.description}
                  onChange={(e) =>
                    setNewItem({ ...newItem, description: e.target.value })
                  }
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream sm:col-span-2"
                  required
                />
                <input
                  type="number"
                  placeholder="Price"
                  value={newItem.price || ''}
                  onChange={(e) =>
                    setNewItem({ ...newItem, price: parseFloat(e.target.value) || 0 })
                  }
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                  required
                />
                <select
                  value={newItem.category}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      category: e.target.value as MenuCategory,
                    })
                  }
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                >
                  {MENU_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <select
                  value={newItem.diet}
                  onChange={(e) =>
                    setNewItem({ ...newItem, diet: e.target.value as DietType })
                  }
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                >
                  <option value="veg">Veg</option>
                  <option value="non-veg">Non-Veg</option>
                </select>
                <input
                  placeholder="Image URL"
                  value={newItem.image}
                  onChange={(e) => setNewItem({ ...newItem, image: e.target.value })}
                  className="rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream sm:col-span-2"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-gold/20 py-2.5 text-gold border border-gold/30 sm:col-span-2"
                >
                  Save Item
                </button>
              </motion.form>
            )}

            <div className="space-y-3">
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  className="glass-panel flex flex-wrap items-center gap-4 rounded-xl p-4"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="h-14 w-14 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <input
                      value={item.name}
                      onChange={(e) => updateItem(item.id, { name: e.target.value })}
                      className="w-full bg-transparent font-display text-lg text-cream outline-none"
                    />
                    <input
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, { description: e.target.value })
                      }
                      className="mt-1 w-full bg-transparent text-sm text-cream/50 outline-none"
                    />
                  </div>
                  <select
                    value={item.category}
                    onChange={(e) =>
                      updateItem(item.id, {
                        category: e.target.value as MenuCategory,
                      })
                    }
                    className="rounded-lg border border-gold/15 bg-charcoal/50 px-3 py-1.5 text-sm text-cream"
                  >
                    {MENU_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    value={item.price}
                    onChange={(e) =>
                      updateItem(item.id, {
                        price: parseFloat(e.target.value) || 0,
                      })
                    }
                    className="w-16 rounded-lg border border-gold/15 bg-charcoal/50 px-2 py-1.5 text-gold"
                  />
                  <button
                    type="button"
                    onClick={() => deleteItem(item.id)}
                    className="rounded-lg p-2 text-red-400/80 hover:bg-red-900/20 transition"
                    aria-label="Delete item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {tab === 'restaurant' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-lg glass-panel rounded-2xl p-6 space-y-4"
          >
            <h2 className="font-display text-xl text-cream">Restaurant Settings</h2>
            {(['name', 'tagline', 'location'] as const).map((field) => (
              <div key={field}>
                <label className="text-xs text-cream/50 uppercase tracking-wider">
                  {field}
                </label>
                <input
                  value={restaurant[field]}
                  onChange={(e) =>
                    setRestaurant({ ...restaurant, [field]: e.target.value })
                  }
                  className="mt-1 w-full rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-3 text-cream outline-none focus:border-gold/40"
                />
              </div>
            ))}
          </motion.div>
        )}

        {tab === 'owners' && (
          <div className="grid gap-8 lg:grid-cols-2">
            <form
              onSubmit={handleAddOwner}
              className="glass-panel rounded-2xl p-6 space-y-4 h-fit"
            >
              <h2 className="font-display text-xl text-cream">Add Owner Account</h2>
              <input
                placeholder="Name"
                value={newOwner.name}
                onChange={(e) => setNewOwner({ ...newOwner, name: e.target.value })}
                className="w-full rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={newOwner.email}
                onChange={(e) => setNewOwner({ ...newOwner, email: e.target.value })}
                className="w-full rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={newOwner.password}
                onChange={(e) =>
                  setNewOwner({ ...newOwner, password: e.target.value })
                }
                className="w-full rounded-xl border border-gold/15 bg-charcoal/50 px-4 py-2.5 text-cream"
                required
              />
              <button
                type="submit"
                className="w-full rounded-xl bg-gold/20 py-2.5 text-gold border border-gold/30"
              >
                Create Owner
              </button>
            </form>

            <div className="space-y-3">
              {owners.map((owner) => (
                <div
                  key={owner.id}
                  className="glass-panel flex items-center justify-between rounded-xl p-4"
                >
                  <div>
                    <p className="text-cream">{owner.name}</p>
                    <p className="text-sm text-cream/50">{owner.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteOwner(owner.id)}
                    className="rounded-lg p-2 text-red-400/80 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
