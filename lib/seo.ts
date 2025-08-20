/**
 * SEO utility functions for Foods Supply website
 * Implements SEO best practices as specified in readme.md
 */

import { siteConfig } from '@/config/site'
import { countArabicWords, normalizeArabic } from './arabic'

export interface SEOData {
  title: string
  description: string
  keywords?: string[]
  canonical?: string
  openGraph?: {
    title: string
    description: string
    image?: string
    type?: string
  }
  twitter?: {
    title: string
    description: string
    image?: string
  }
}

/**
 * Generate SEO-optimized title with template
 */
export function generateTitle(pageTitle: string, includeTemplate: boolean = true): string {
  if (!includeTemplate) return pageTitle
  
  // Apply title template from siteConfig
  return siteConfig.titleTemplate.replace('%s', pageTitle)
}

/**
 * Generate meta description with proper length and keywords
 */
export function generateDescription(content: string, keywords: string[] = []): string {
  // Aim for 140-160 characters as specified in prompt
  let description = content.slice(0, 140)
  
  // Try to cut at word boundary
  const lastSpace = description.lastIndexOf(' ')
  if (lastSpace > 100) {
    description = description.slice(0, lastSpace)
  }
  
  // Add key terms if space allows
  if (keywords.length > 0 && description.length < 120) {
    const remainingSpace = 150 - description.length
    const keywordsText = keywords.slice(0, 2).join('، ')
    if (keywordsText.length <= remainingSpace) {
      description += ` - ${keywordsText}`
    }
  }
  
  return description.trim()
}

/**
 * Generate canonical URL
 */
export function generateCanonical(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `https://${siteConfig.domain}${cleanPath}`
}

/**
 * Generate keywords array for Arabic content
 */
export function generateKeywords(content: string, productName?: string, cityName?: string): string[] {
  const keywords: string[] = []
  
  // Base business keywords
  keywords.push('مورد لحوم مجمدة', 'توريد دواجن', 'سلسلة تبريد', 'مطاعم السعودية')
  
  // Add product-specific keywords
  if (productName) {
    keywords.push(productName)
    const normalized = normalizeArabic(productName)
    if (normalized.includes('لحم') || normalized.includes('بقر')) {
      keywords.push('لحوم برازيلي', 'لحم بقري مجمد')
    }
    if (normalized.includes('دجاج') || normalized.includes('دواجن')) {
      keywords.push('دجاج مجمد', 'دواجن للمطاعم')
    }
    if (normalized.includes('شاورما')) {
      keywords.push('شاورما جاهزة', 'شاورما للمطاعم')
    }
  }
  
  // Add city-specific keywords
  if (cityName) {
    keywords.push(`توريد ${cityName}`, `مطاعم ${cityName}`)
  }
  
  // Extract relevant terms from content
  const contentWords = extractKeywordsFromContent(content)
  keywords.push(...contentWords.slice(0, 3))
  
  return Array.from(new Set(keywords)).slice(0, 8) // Remove duplicates and limit
}

/**
 * Extract relevant keywords from Arabic content
 */
function extractKeywordsFromContent(content: string): string[] {
  const relevantTerms = [
    'حلال', 'جودة', 'تبريد', 'توريد', 'مطاعم', 'فنادق', 'مجمد', 'طازج',
    'برازيلي', 'هندي', 'روسي', 'سعودي', 'يومي', 'أسبوعي', 'سريع', 'موثوق'
  ]
  
  const normalizedContent = normalizeArabic(content)
  return relevantTerms.filter(term => 
    normalizedContent.includes(normalizeArabic(term))
  )
}

/**
 * Validate SEO requirements for a page
 */
export function validatePageSEO(pageData: {
  title: string
  description: string
  content: string
  h1: string
  internalLinks: number
  hasCanonical: boolean
  hasSchema: boolean
}): {
  score: number
  issues: string[]
  recommendations: string[]
} {
  const issues: string[] = []
  const recommendations: string[] = []
  let score = 100

  // Title validation
  if (pageData.title.length > 60) {
    issues.push('العنوان طويل جداً')
    recommendations.push('اختصر العنوان ليكون أقل من 60 حرف')
    score -= 10
  }
  if (pageData.title.length < 30) {
    issues.push('العنوان قصير جداً')
    recommendations.push('أضف تفاصيل أكثر للعنوان')
    score -= 10
  }

  // Description validation
  if (pageData.description.length > 160 || pageData.description.length < 140) {
    issues.push('الوصف خارج الطول المثالي')
    recommendations.push('اجعل الوصف بين 140-160 حرف')
    score -= 10
  }

  // H1 validation
  if (!pageData.h1) {
    issues.push('لا يوجد عنوان H1')
    recommendations.push('أضف عنوان H1 واضح')
    score -= 15
  } else if (!/[\u0600-\u06FF]/.test(pageData.h1)) {
    issues.push('H1 لا يحتوي على نص عربي')
    recommendations.push('أضف محتوى عربي للعنوان الرئيسي')
    score -= 10
  }

  // Internal links validation
  if (pageData.internalLinks < 6) {
    issues.push('عدد الروابط الداخلية قليل')
    recommendations.push('أضف المزيد من الروابط الداخلية (6 على الأقل)')
    score -= 15
  }

  // Technical SEO
  if (!pageData.hasCanonical) {
    issues.push('لا يوجد canonical URL')
    recommendations.push('أضف canonical URL للصفحة')
    score -= 10
  }

  if (!pageData.hasSchema) {
    issues.push('لا يوجد schema markup')
    recommendations.push('أضف البيانات المنظمة JSON-LD')
    score -= 15
  }

  // Content quality
  const wordCount = countArabicWords(pageData.content)
  if (wordCount < 200) {
    issues.push('المحتوى قصير جداً')
    recommendations.push('أضف المزيد من المحتوى المفيد')
    score -= 10
  }

  return {
    score: Math.max(score, 0),
    issues,
    recommendations
  }
}

/**
 * Generate Open Graph data
 */
export function generateOpenGraph(data: {
  title: string
  description: string
  image?: string
  type?: string
  url?: string
}): Record<string, string> {
  return {
    'og:title': data.title,
    'og:description': data.description,
    'og:type': data.type || 'website',
    'og:url': data.url || generateCanonical(''),
    'og:site_name': siteConfig.brand,
    'og:locale': 'ar_SA',
    ...(data.image && { 'og:image': data.image })
  }
}

/**
 * Generate Twitter Card data
 */
export function generateTwitterCard(data: {
  title: string
  description: string
  image?: string
}): Record<string, string> {
  return {
    'twitter:card': 'summary_large_image',
    'twitter:title': data.title,
    'twitter:description': data.description,
    'twitter:creator': '@foodssupply',
    ...(data.image && { 'twitter:image': data.image })
  }
}

/**
 * Check content length requirements based on page type
 */
export function getContentRequirements(pageType: 'category' | 'product' | 'city' | 'general'): {
  minWords: number
  maxWords: number
  expectedLinks: number
} {
  switch (pageType) {
    case 'category':
      return { minWords: 600, maxWords: 800, expectedLinks: 8 }
    case 'product':
      return { minWords: 250, maxWords: 400, expectedLinks: 6 }
    case 'city':
      return { minWords: 400, maxWords: 600, expectedLinks: 7 }
    default:
      return { minWords: 200, maxWords: 1000, expectedLinks: 6 }
  }
}

/**
 * Generate structured data for different page types
 */
export function generateStructuredData(type: string, data: any) {
  const baseSchema = {
    "@context": "https://schema.org",
    "@type": type
  }

  switch (type) {
    case 'Product':
      return {
        ...baseSchema,
        name: data.nameAr,
        description: data.description,
        category: data.category,
        brand: {
          "@type": "Brand",
          name: siteConfig.brand
        },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "SAR",
          availability: "https://schema.org/InStock"
        }
      }
    
    case 'LocalBusiness':
      return {
        ...baseSchema,
        name: siteConfig.brand,
        address: {
          "@type": "PostalAddress",
          addressLocality: data.city,
          addressCountry: "SA"
        },
        telephone: siteConfig.phone,
        email: siteConfig.email
      }
    
    case 'Organization':
      return {
        ...baseSchema,
        name: siteConfig.brand,
        url: `https://${siteConfig.domain}`,
        logo: `https://${siteConfig.domain}/logo.png`,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.phone,
          contactType: "customer service"
        }
      }
    
    default:
      return baseSchema
  }
}
