import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  ANALYTICS_DATA,
  DEFAULT_RESTAURANT,
  INITIAL_MENU,
  INITIAL_OWNERS,
  MENU_DATA_VERSION,
} from '../data/initialData'
import type {
  AnalyticsData,
  MenuCategory,
  MenuItem,
  OwnerAccount,
  Restaurant,
} from '../types'
import { applyMenuItemDetails } from '../data/menuItemDetails'
import { KEYS, loadFromStorage, saveToStorage } from '../utils/storage'
import { normalizeMenuItem } from '../utils/menuItem'

interface MenuContextValue {
  items: MenuItem[]
  restaurant: Restaurant
  owners: OwnerAccount[]
  analytics: AnalyticsData
  visibleItems: MenuItem[]
  getByCategory: (category: MenuCategory) => MenuItem[]
  updateItem: (id: string, patch: Partial<MenuItem>) => void
  addItem: (item: Omit<MenuItem, 'id'>) => void
  deleteItem: (id: string) => void
  setRestaurant: (restaurant: Restaurant) => void
  addOwner: (owner: Omit<OwnerAccount, 'id'>) => void
  deleteOwner: (id: string) => void
}

const MenuContext = createContext<MenuContextValue | null>(null)

function enrichStoredMenu(raw: MenuItem[]): MenuItem[] {
  return raw.map((item) =>
    applyMenuItemDetails(normalizeMenuItem(item)),
  )
}

function loadInitialMenu(): MenuItem[] {
  const storedVersion = loadFromStorage<number | null>(KEYS.menuVersion, null)
  if (storedVersion !== MENU_DATA_VERSION) {
    saveToStorage(KEYS.menu, INITIAL_MENU)
    saveToStorage(KEYS.menuVersion, MENU_DATA_VERSION)
    return INITIAL_MENU
  }
  const stored = loadFromStorage<MenuItem[]>(KEYS.menu, INITIAL_MENU)
  return enrichStoredMenu(stored)
}

export function MenuProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<MenuItem[]>(loadInitialMenu)
  const [restaurant, setRestaurantState] = useState<Restaurant>(() =>
    loadFromStorage(KEYS.restaurant, DEFAULT_RESTAURANT),
  )
  const [owners, setOwners] = useState<OwnerAccount[]>(() =>
    loadFromStorage(KEYS.owners, INITIAL_OWNERS),
  )

  const persistItems = useCallback((next: MenuItem[]) => {
    const normalized = enrichStoredMenu(next)
    setItems(normalized)
    saveToStorage(KEYS.menu, normalized)
    saveToStorage(KEYS.menuVersion, MENU_DATA_VERSION)
  }, [])

  const visibleItems = useMemo(
    () => items.filter((i) => !i.hidden),
    [items],
  )

  const getByCategory = useCallback(
    (category: MenuCategory) =>
      visibleItems
        .filter((i) => i.category === category)
        .sort((a, b) => a.name.localeCompare(b.name)),
    [visibleItems],
  )

  const updateItem = useCallback(
    (id: string, patch: Partial<MenuItem>) => {
      persistItems(
        items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
      )
    },
    [items, persistItems],
  )

  const addItem = useCallback(
    (item: Omit<MenuItem, 'id'>) => {
      const id = `item-${Date.now()}`
      persistItems([
        ...items,
        applyMenuItemDetails(normalizeMenuItem({ ...item, id })),
      ])
    },
    [items, persistItems],
  )

  const deleteItem = useCallback(
    (id: string) => {
      persistItems(items.filter((i) => i.id !== id))
    },
    [items, persistItems],
  )

  const setRestaurant = useCallback((next: Restaurant) => {
    setRestaurantState(next)
    saveToStorage(KEYS.restaurant, next)
  }, [])

  const addOwner = useCallback(
    (owner: Omit<OwnerAccount, 'id'>) => {
      const next = [...owners, { ...owner, id: `owner-${Date.now()}` }]
      setOwners(next)
      saveToStorage(KEYS.owners, next)
    },
    [owners],
  )

  const deleteOwner = useCallback(
    (id: string) => {
      const next = owners.filter((o) => o.id !== id)
      setOwners(next)
      saveToStorage(KEYS.owners, next)
    },
    [owners],
  )

  const value = useMemo(
    () => ({
      items,
      restaurant,
      owners,
      analytics: ANALYTICS_DATA,
      visibleItems,
      getByCategory,
      updateItem,
      addItem,
      deleteItem,
      setRestaurant,
      addOwner,
      deleteOwner,
    }),
    [
      items,
      restaurant,
      owners,
      visibleItems,
      getByCategory,
      updateItem,
      addItem,
      deleteItem,
      setRestaurant,
      addOwner,
      deleteOwner,
    ],
  )

  return (
    <MenuContext.Provider value={value}>{children}</MenuContext.Provider>
  )
}

export function useMenu() {
  const ctx = useContext(MenuContext)
  if (!ctx) throw new Error('useMenu must be used within MenuProvider')
  return ctx
}
