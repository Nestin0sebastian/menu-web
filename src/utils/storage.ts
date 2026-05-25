const KEYS = {
  menu: 'luxury-menu-items',
  menuVersion: 'luxury-menu-version',
  owners: 'luxury-owner-accounts',
  restaurant: 'luxury-restaurant',
  auth: 'luxury-auth',
} as const

export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function saveToStorage<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data))
}

export { KEYS }
