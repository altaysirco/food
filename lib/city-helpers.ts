// City mapping helpers for consistent URL slugs

export const cityToSlugMap: { [key: string]: string } = {
  'الرياض': 'riyadh',
  'جدة': 'jeddah', 
  'الدمام': 'dammam',
  'الخبر': 'khobar',
  'مكة المكرمة': 'makkah',
  'المدينة المنورة': 'madinah',
  'الطائف': 'taif',
  'تبوك': 'tabuk',
  'أبها': 'abha',
  'جازان': 'jazan',
  'ينبع': 'yanbu',
  'بريدة': 'buraidah',
  'عنيزة': 'unaizah',
  'حائل': 'hail',
  'نجران': 'najran',
}

export const slugToCityMap: { [key: string]: string } = Object.fromEntries(
  Object.entries(cityToSlugMap).map(([arabic, english]) => [english, arabic])
)

export function getCitySlug(cityName: string): string {
  return cityToSlugMap[cityName] || cityName.toLowerCase().replace(/\s+/g, '-')
}

export function getCityFromSlug(slug: string): string {
  return slugToCityMap[slug] || slug
}
