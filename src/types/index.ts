export type UserRole = 'user' | 'owner' | 'developer'

export type MenuCategory =
  | 'Starters'
  | 'Main Course'
  | 'Arabian'
  | 'Chinese'
  | 'Beverages'
  | 'Desserts'

export type DietType = 'veg' | 'non-veg'

export type SpiceLevel = 'none' | 'mild' | 'medium' | 'hot'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  diet: DietType
  soldOut: boolean
  hidden: boolean
  popularity: number
  calories: number
  ingredients: string[]
  tasteProfile: string[]
  preparationStyle: string
  spiceLevel: SpiceLevel
  chefRecommended: boolean
  rating: number
  servingSize: string
  allergens?: string[]
}

export interface Restaurant {
  id: string
  name: string
  tagline: string
  location: string
}

export interface OwnerAccount {
  id: string
  email: string
  password: string
  restaurantId: string
  name: string
}

export interface AuthUser {
  role: UserRole
  email: string
  name: string
  restaurantId?: string
}

export interface AnalyticsData {
  menuPopularity: { name: string; views: number }[]
  categoryPerformance: { category: string; orders: number }[]
  trafficOverview: { day: string; visits: number }[]
  restaurantActivity: { hour: string; activity: number }[]
}
