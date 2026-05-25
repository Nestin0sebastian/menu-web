import { MENU_CATEGORIES } from '../data/categories'
import type { MenuCategory, MenuItem, SpiceLevel } from '../types'

export const FALLBACK_FOOD_IMAGE =
  'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80'

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`
}

export function isValidCategory(category: string): category is MenuCategory {
  return MENU_CATEGORIES.includes(category as MenuCategory)
}

function defaultSpiceForCategory(category: MenuCategory): SpiceLevel {
  if (category === 'Chinese') return 'medium'
  if (category === 'Arabian') return 'mild'
  if (category === 'Beverages' || category === 'Desserts') return 'none'
  return 'mild'
}

function defaultServing(category: MenuCategory): string {
  if (category === 'Beverages') return '350 ml'
  if (category === 'Desserts') return '1 portion'
  if (category === 'Starters') return '4 pieces'
  return '1 plate'
}

export type MenuItemSeed = Omit<
  MenuItem,
  | 'calories'
  | 'ingredients'
  | 'tasteProfile'
  | 'preparationStyle'
  | 'spiceLevel'
  | 'chefRecommended'
  | 'rating'
  | 'servingSize'
> & {
  calories?: number
  ingredients?: string[]
  tasteProfile?: string[]
  preparationStyle?: string
  spiceLevel?: SpiceLevel
  chefRecommended?: boolean
  rating?: number
  servingSize?: string
  allergens?: string[]
}

export function normalizeMenuItem(raw: MenuItemSeed | Partial<MenuItem>): MenuItem {
  const category = isValidCategory(String(raw.category ?? ''))
    ? (raw.category as MenuCategory)
    : 'Starters'

  const diet = raw.diet === 'veg' ? 'veg' : 'non-veg'
  const price = typeof raw.price === 'number' && !Number.isNaN(raw.price) ? raw.price : 0
  const spiceLevels: SpiceLevel[] = ['none', 'mild', 'medium', 'hot']
  const spiceLevel =
    raw.spiceLevel && spiceLevels.includes(raw.spiceLevel)
      ? raw.spiceLevel
      : defaultSpiceForCategory(category)

  return {
    id: String(raw.id ?? `item-${Date.now()}`),
    name: String(raw.name ?? '').trim() || "Chef's Special",
    description:
      String(raw.description ?? '').trim() ||
      'A refined house preparation crafted with premium ingredients.',
    price,
    category,
    image: String(raw.image ?? '').trim() || FALLBACK_FOOD_IMAGE,
    diet,
    soldOut: Boolean(raw.soldOut),
    hidden: Boolean(raw.hidden),
    popularity: typeof raw.popularity === 'number' ? raw.popularity : 70,
    calories: typeof raw.calories === 'number' ? raw.calories : 320,
    ingredients:
      Array.isArray(raw.ingredients) && raw.ingredients.length > 0
        ? raw.ingredients
        : ["chef's selection", 'herbs', 'spices'],
    tasteProfile:
      Array.isArray(raw.tasteProfile) && raw.tasteProfile.length > 0
        ? raw.tasteProfile
        : ['rich'],
    preparationStyle: String(raw.preparationStyle ?? '').trim() || 'slow cooked',
    spiceLevel,
    chefRecommended: Boolean(raw.chefRecommended),
    rating:
      typeof raw.rating === 'number' && raw.rating >= 1 && raw.rating <= 5
        ? Math.round(raw.rating * 10) / 10
        : 4.5,
    servingSize: String(raw.servingSize ?? '').trim() || defaultServing(category),
    allergens: Array.isArray(raw.allergens) ? raw.allergens : undefined,
  }
}

export function createDefaultMenuExtras(
  category: MenuCategory,
  diet: MenuItem['diet'],
): Pick<
  MenuItem,
  | 'calories'
  | 'ingredients'
  | 'tasteProfile'
  | 'preparationStyle'
  | 'spiceLevel'
  | 'chefRecommended'
  | 'rating'
  | 'servingSize'
  | 'soldOut'
  | 'hidden'
  | 'popularity'
> {
  return {
    calories: category === 'Beverages' ? 180 : category === 'Desserts' ? 340 : 420,
    ingredients: diet === 'veg' ? ['seasonal vegetables', 'herbs', 'spices'] : ['protein', 'herbs', 'spices'],
    tasteProfile: ['rich'],
    preparationStyle: 'slow cooked',
    spiceLevel: defaultSpiceForCategory(category),
    chefRecommended: false,
    rating: 4.4,
    servingSize: defaultServing(category),
    soldOut: false,
    hidden: false,
    popularity: 50,
  }
}
