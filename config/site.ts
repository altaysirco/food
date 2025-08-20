export const siteConfig = {
  brand: 'فودز سبلاي',
  domain: 'foods-supply.sa',
  phone: '+966-50-123-4567',
  whatsapp: 'https://wa.me/966501234567',
  email: 'sales@foods-supply.sa',
  baseCity: 'الرياض',
  cities: ['الرياض', 'جدة', 'الدمام', 'الخبر', 'مكة المكرمة', 'المدينة المنورة', 'الطائف', 'تبوك', 'أبها', 'جازان', 'ينبع', 'بريدة', 'عنيزة', 'حائل', 'نجران'],
  hreflang: 'ar-SA',
  
  // SEO defaults
  defaultTitle: 'مورد لحوم ودواجن وخضروات مجمدة للمطاعم في السعودية',
  titleTemplate: '%s | فودز سبلاي',
  defaultDescription: 'مورد موثوق للحوم والدواجن المجمدة وخضروات مجمدة للمطاعم والفنادق في السعودية. سلسلة تبريد متكاملة وتوريد يومي.',
  
  // Social links
  social: {
    twitter: 'https://twitter.com/foodssupply',
    instagram: 'https://instagram.com/foodssupply',
    linkedin: 'https://linkedin.com/company/foodssupply',
  },
  
  // Business info
  businessType: 'FoodEstablishment',
  foundingDate: '2020-01-01',
  
  // API endpoints
  apiUrl: process.env.NEXT_PUBLIC_API_URL || 'https://api.foods-supply.sa',
}
