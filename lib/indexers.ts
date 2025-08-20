/**
 * Data indexers for efficient data retrieval
 * Implements data indexing requirements from readme.md
 */

import { products, Product } from '@/data/products'
import { categories, Category } from '@/data/categories'
import { siteConfig } from '@/config/site'

/**
 * Index products by category
 */
export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter(product => product.category === categorySlug)
}

/**
 * Index products by origin country
 */
export function getProductsByOrigin(origin: string): Product[] {
  return products.filter(product => product.origin === origin)
}

/**
 * Index products by storage type
 */
export function getProductsByStorage(storage: 'Frozen' | 'Chilled'): Product[] {
  return products.filter(product => product.storage === storage)
}

/**
 * Get products available in a specific city
 * All products are available in all cities for this implementation
 */
export function getProductsByCity(cityName: string): Product[] {
  // All products available in all cities
  return products
}

/**
 * Get related products based on category and origin
 */
export function getRelatedProducts(product: Product, limit: number = 3): Product[] {
  return products
    .filter(p => 
      p.slug !== product.slug && (
        p.category === product.category || 
        p.origin === product.origin
      )
    )
    .slice(0, limit)
}

/**
 * Get featured products for homepage
 */
export function getFeaturedProducts(limit: number = 6): Product[] {
  // Get a mix from different categories
  const featuredSlugs = [
    'topside-brazil',      // Meat - Brazil
    'chicken-1000',        // Poultry
    'potato-2-5kg',        // Vegetables
    'shawarma-arasa',      // Shawarma
    'tahina',              // Kitchen
    'lamb-cuts'            // Meat - Local
  ]
  
  return products
    .filter(p => featuredSlugs.includes(p.slug))
    .slice(0, limit)
}

/**
 * Get products by multiple filters
 */
export function getProductsFiltered(filters: {
  category?: string
  origin?: string
  storage?: 'Frozen' | 'Chilled'
  search?: string
}): Product[] {
  let filtered = [...products]

  if (filters.category) {
    filtered = filtered.filter(p => p.category === filters.category)
  }

  if (filters.origin) {
    filtered = filtered.filter(p => p.origin === filters.origin)
  }

  if (filters.storage) {
    filtered = filtered.filter(p => p.storage === filters.storage)
  }

  if (filters.search) {
    const searchTerm = filters.search.toLowerCase()
    filtered = filtered.filter(p => 
      p.nameAr.toLowerCase().includes(searchTerm) ||
      p.slug.includes(searchTerm) ||
      p.synonyms?.some(s => s.toLowerCase().includes(searchTerm))
    )
  }

  return filtered
}

/**
 * Get category statistics
 */
export function getCategoryStats(categorySlug: string) {
  const categoryProducts = getProductsByCategory(categorySlug)
  const origins = Array.from(new Set(categoryProducts.map(p => p.origin).filter(Boolean)))
  
  return {
    totalProducts: categoryProducts.length,
    origins: origins,
    storageTypes: Array.from(new Set(categoryProducts.map(p => p.storage))),
    hasImages: categoryProducts.filter(p => p.image).length,
    hasVideos: categoryProducts.filter(p => 
      // Check if product has associated video based on name/category
      p.nameAr.includes('شاورما') || 
      p.category === 'frozen-veg' ||
      p.category === 'kitchen'
    ).length
  }
}

/**
 * Get city statistics
 */
export function getCityStats(cityName: string) {
  // Mock data - in real implementation this would come from database
  const cityData: { [key: string]: any } = {
    'الرياض': {
      totalClients: 150,
      deliveryVehicles: 35,
      weeklyDeliveries: 500,
      coverage: 'شامل'
    },
    'جدة': {
      totalClients: 120,
      deliveryVehicles: 25,
      weeklyDeliveries: 300,
      coverage: 'شامل'
    },
    'الدمام': {
      totalClients: 80,
      deliveryVehicles: 20,
      weeklyDeliveries: 200,
      coverage: 'إقليمي'
    }
  }

  return cityData[cityName] || {
    totalClients: 50,
    deliveryVehicles: 10,
    weeklyDeliveries: 100,
    coverage: 'محلي'
  }
}

/**
 * Get business insights for analytics
 */
export function getBusinessInsights() {
  return {
    totalProducts: products.length,
    totalCategories: categories.length,
    totalCities: siteConfig.cities.length,
    productsByCategory: categories.map(cat => ({
      category: cat.nameAr,
      count: getProductsByCategory(cat.slug).length
    })),
    productsByOrigin: ['Brazil', 'India', 'Russia', 'KSA', 'Mixed'].map(origin => ({
      origin,
      count: products.filter(p => p.origin === origin).length
    })),
    storageDistribution: {
      frozen: products.filter(p => p.storage === 'Frozen').length,
      chilled: products.filter(p => p.storage === 'Chilled').length
    }
  }
}

/**
 * Search indexing for better performance
 */
export async function createSearchIndex() {
  const searchIndex = []

  // Index products
  for (const product of products) {
    const category = categories.find(c => c.slug === product.category)
    searchIndex.push({
      type: 'product',
      id: product.slug,
      title: product.nameAr,
      content: `${product.nameAr} ${product.synonyms?.join(' ') || ''} ${category?.nameAr || ''}`,
      url: `/products/${product.category}/${product.slug}`,
      category: category?.nameAr,
      image: product.image
    })
  }

  // Index categories
  for (const category of categories) {
    searchIndex.push({
      type: 'category',
      id: category.slug,
      title: category.nameAr,
      content: `${category.nameAr} ${category.descriptionAr || ''}`,
      url: `/products/${category.slug}`,
      image: category.image
    })
  }

  // Index cities
  for (const city of siteConfig.cities) {
    const { getCitySlug } = await import('@/lib/city-helpers')
    const citySlug = getCitySlug(city)
    searchIndex.push({
      type: 'city',
      id: citySlug,
      title: `توريد في ${city}`,
      content: `${city} توريد مطاعم فنادق`,
      url: `/locations/${citySlug}`
    })
  }

  return searchIndex
}

/**
 * Get popular search terms
 */
export function getPopularSearchTerms(): string[] {
  return [
    'لحم بقري برازيلي',
    'دجاج مجمد',
    'شاورما جاهزة', 
    'خضروات مجمدة',
    'صدور دجاج',
    'بازلاء مجمدة',
    'توب سايد',
    'تندر ليون',
    'ريش غنم',
    'طحينة سمسم'
  ]
}

/**
 * Get trending products based on category popularity
 */
export function getTrendingProducts(limit: number = 6): Product[] {
  // Simulate trending based on diverse category representation
  const trending = []
  
  // Get top product from each category
  for (const category of categories) {
    const categoryProducts = getProductsByCategory(category.slug)
    if (categoryProducts.length > 0) {
      trending.push(categoryProducts[0])
    }
  }

  // Fill remaining slots with meat products (most popular category)
  const meatProducts = getProductsByCategory('meat')
  const remaining = limit - trending.length
  trending.push(...meatProducts.slice(1, remaining + 1))

  return trending.slice(0, limit)
}

/**
 * Get seasonal recommendations
 */
export function getSeasonalProducts(): Product[] {
  const currentMonth = new Date().getMonth()
  
  // Winter months (Nov-Feb): More hot food ingredients
  if (currentMonth >= 10 || currentMonth <= 1) {
    return products.filter(p => 
      p.nameAr.includes('شاورما') || 
      p.nameAr.includes('ريش') ||
      p.category === 'meat'
    ).slice(0, 8)
  }
  
  // Summer months (Jun-Aug): More grilling items
  if (currentMonth >= 5 && currentMonth <= 7) {
    return products.filter(p =>
      p.nameAr.includes('قطع') ||
      p.category === 'poultry' ||
      p.nameAr.includes('تندر')
    ).slice(0, 8)
  }

  // Default: Mixed selection
  return getFeaturedProducts(8)
}
