/**
 * JSON-LD structured data helpers
 * Implements structured data requirements from readme.md
 */

import { siteConfig } from '@/config/site'
import { Product } from '@/data/products'
import { Category } from '@/data/categories'

/**
 * Generate Organization schema
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "@id": `https://${siteConfig.domain}/#organization`,
    "name": siteConfig.brand,
    "url": `https://${siteConfig.domain}`,
    "logo": {
      "@type": "ImageObject",
      "url": `https://${siteConfig.domain}/logo.png`,
      "width": 300,
      "height": 100
    },
    "description": siteConfig.defaultDescription,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.baseCity,
      "addressCountry": "SA",
      "addressRegion": "الرياض"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "24.7136",
      "longitude": "46.6753"
    },
    "foundingDate": "2014-01-01",
    "numberOfEmployees": {
      "@type": "QuantitativeValue",
      "value": "50-100"
    },
    "knowsAbout": [
      "توريد اللحوم المجمدة",
      "توريد الدواجن", 
      "الخضروات المجمدة",
      "سلسلة التبريد",
      "خدمات المطاعم والفنادق"
    ],
    "serviceArea": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "areaServed": siteConfig.cities.map(city => ({
      "@type": "City",
      "name": city,
      "containedInPlace": {
        "@type": "Country", 
        "name": "Saudi Arabia"
      }
    })),
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "كتالوج منتجات فودز سبلاي",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product",
            "name": "لحوم مجمدة",
            "category": "Frozen Meat"
          }
        },
        {
          "@type": "Offer", 
          "itemOffered": {
            "@type": "Product",
            "name": "دواجن مجمدة",
            "category": "Frozen Poultry"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Product", 
            "name": "خضروات مجمدة",
            "category": "Frozen Vegetables"
          }
        }
      ]
    },
    "sameAs": [
      siteConfig.social.twitter,
      siteConfig.social.instagram,
      siteConfig.social.linkedin
    ],
    "contactPoint": [
      {
        "@type": "ContactPoint",
        "telephone": siteConfig.phone,
        "contactType": "customer service",
        "availableLanguage": ["ar", "en"],
        "areaServed": "SA"
      },
      {
        "@type": "ContactPoint",
        "url": siteConfig.whatsapp,
        "contactType": "customer support",
        "availableLanguage": "ar"
      }
    ]
  }
}

/**
 * Generate WebSite schema with SearchAction
 */
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `https://${siteConfig.domain}/#website`,
    "name": siteConfig.brand,
    "alternateName": "Foods Supply Saudi Arabia",
    "url": `https://${siteConfig.domain}`,
    "description": siteConfig.defaultDescription,
    "inLanguage": "ar-SA",
    "isAccessibleForFree": true,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `https://${siteConfig.domain}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    },
    "mainEntity": {
      "@id": `https://${siteConfig.domain}/#organization`
    }
  }
}

/**
 * Generate Product schema for individual products
 */
export function generateProductSchema(product: Product, category: Category) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `https://${siteConfig.domain}/products/${product.category}/${product.slug}/#product`,
    "name": product.nameAr,
    "alternateName": product.synonyms || [],
    "description": `${product.nameAr} ${product.origin ? `من ${product.origin}` : ''} - ${product.storage === 'Frozen' ? 'مجمد' : 'مبرد'}. متوفر للتوريد للمطاعم والفنادق في السعودية.`,
    "category": category.nameAr,
    "brand": {
      "@type": "Brand",
      "name": siteConfig.brand,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "manufacturer": {
      "@type": "Organization",
      "name": siteConfig.brand,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "image": product.image ? {
      "@type": "ImageObject",
      "url": `https://${siteConfig.domain}/images/${product.image}`,
      "caption": product.nameAr
    } : undefined,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "SAR",
      "availability": "https://schema.org/InStock",
      "businessFunction": "https://schema.org/Sell",
      "seller": {
        "@type": "Organization",
        "name": siteConfig.brand,
        "@id": `https://${siteConfig.domain}/#organization`
      },
      "areaServed": siteConfig.cities.map(city => ({
        "@type": "City",
        "name": city
      }))
    },
    "additionalProperty": [
      {
        "@type": "PropertyValue",
        "name": "المنشأ",
        "value": product.origin || "متنوع"
      },
      {
        "@type": "PropertyValue", 
        "name": "طريقة الحفظ",
        "value": product.storage === 'Frozen' ? 'مجمد في -18°م' : 'مبرد'
      },
      {
        "@type": "PropertyValue",
        "name": "الاستخدام",
        "value": product.shortUse || "للمطاعم والفنادق"
      }
    ],
    "audience": {
      "@type": "BusinessAudience",
      "name": "المطاعم والفنادق والمطابخ المركزية"
    }
  }
}

/**
 * Generate BreadcrumbList schema
 */
export function generateBreadcrumbSchema(items: Array<{ name: string; url: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  }
}

/**
 * Generate FAQPage schema
 */
export function generateFAQSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer
      }
    }))
  }
}

/**
 * Generate LocalBusiness schema for city pages
 */
export function generateLocalBusinessSchema(cityName: string) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `https://${siteConfig.domain}/locations/${cityName.toLowerCase().replace(/\s+/g, '-')}/#business`,
    "name": `${siteConfig.brand} - ${cityName}`,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": cityName,
      "addressCountry": "SA"
    },
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "url": `https://${siteConfig.domain}/locations/${cityName.toLowerCase().replace(/\s+/g, '-')}`,
    "serviceArea": {
      "@type": "City",
      "name": cityName,
      "containedInPlace": {
        "@type": "Country",
        "name": "Saudi Arabia"
      }
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": `خدمات التوريد في ${cityName}`,
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "توريد لحوم مجمدة",
            "areaServed": cityName
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service", 
            "name": "توريد دواجن",
            "areaServed": cityName
          }
        }
      ]
    },
    "parentOrganization": {
      "@id": `https://${siteConfig.domain}/#organization`
    }
  }
}

/**
 * Generate Service schema
 */
export function generateServiceSchema(serviceName: string, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": serviceName,
    "description": description,
    "provider": {
      "@type": "Organization",
      "name": siteConfig.brand,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "serviceType": "Food Supply Services",
    "audience": {
      "@type": "BusinessAudience",
      "name": "المطاعم والفنادق"
    }
  }
}

/**
 * Generate Recipe schema for cooking content
 */
export function generateRecipeSchema(recipe: {
  name: string
  description: string
  prepTime: string
  cookTime: string
  serves: string
  ingredients: string[]
  steps: string[]
  image?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Recipe",
    "name": recipe.name,
    "description": recipe.description,
    "image": recipe.image ? `https://${siteConfig.domain}${recipe.image}` : undefined,
    "author": {
      "@type": "Organization",
      "name": siteConfig.brand
    },
    "prepTime": recipe.prepTime.includes('ساعة') ? 
      `PT${recipe.prepTime.replace(' ساعة', 'H').replace(' دقيقة', 'M')}` :
      `PT${recipe.prepTime.replace(' دقيقة', 'M')}`,
    "cookTime": recipe.cookTime.includes('ساعة') ?
      `PT${recipe.cookTime.replace(' ساعة', 'H').replace(' دقيقة', 'M')}` :
      `PT${recipe.cookTime.replace(' دقيقة', 'M')}`,
    "recipeYield": recipe.serves,
    "recipeIngredient": recipe.ingredients,
    "recipeInstructions": recipe.steps.map((step, index) => ({
      "@type": "HowToStep",
      "position": index + 1,
      "text": step
    })),
    "recipeCategory": "وصفات المطاعم",
    "recipeCuisine": "عربي",
    "keywords": ["مطاعم", "طبخ احترافي", "وصفات", siteConfig.brand],
    "nutrition": {
      "@type": "NutritionInformation",
      "description": "معلومات غذائية متوفرة عند الطلب"
    }
  }
}

/**
 * Generate Article schema for blog posts
 */
export function generateArticleSchema(article: {
  title: string
  excerpt: string
  author: string
  datePublished: string
  category: string
  image?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": article.title,
    "description": article.excerpt,
    "image": article.image ? `https://${siteConfig.domain}${article.image}` : undefined,
    "author": {
      "@type": "Person",
      "name": article.author,
      "worksFor": {
        "@type": "Organization",
        "name": siteConfig.brand
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brand,
      "logo": {
        "@type": "ImageObject",
        "url": `https://${siteConfig.domain}/logo.png`
      }
    },
    "datePublished": article.datePublished,
    "dateModified": article.datePublished,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://${siteConfig.domain}/blog`
    },
    "articleSection": article.category,
    "keywords": ["توريد غذائي", "مطاعم", "نصائح", article.category],
    "inLanguage": "ar-SA",
    "audience": {
      "@type": "BusinessAudience",
      "name": "أصحاب المطاعم والفنادق"
    }
  }
}

/**
 * Generate ItemList schema for product collections
 */
export function generateItemListSchema(
  name: string, 
  description: string,
  items: Array<{ name: string; url: string; image?: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": name,
    "description": description,
    "numberOfItems": items.length,
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "url": item.url,
      "image": item.image
    }))
  }
}

/**
 * Generate VideoObject schema
 */
export function generateVideoSchema(video: {
  name: string
  description: string
  contentUrl: string
  thumbnailUrl?: string
  uploadDate?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": video.name,
    "description": video.description,
    "contentUrl": `https://${siteConfig.domain}${video.contentUrl}`,
    "thumbnailUrl": video.thumbnailUrl ? `https://${siteConfig.domain}${video.thumbnailUrl}` : undefined,
    "uploadDate": video.uploadDate || new Date().toISOString(),
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brand,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "inLanguage": "ar-SA",
    "embedUrl": `https://${siteConfig.domain}${video.contentUrl}`,
    "duration": "PT30S", // Approximate duration
    "keywords": ["منتجات مجمدة", "توريد", "مطاعم", siteConfig.brand]
  }
}

/**
 * Generate Course schema for cooking guides
 */
export function generateCourseSchema(course: {
  name: string
  description: string
  provider: string
  lessons: Array<{ name: string; description: string }>
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": course.name,
    "description": course.description,
    "provider": {
      "@type": "Organization",
      "name": course.provider,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "hasCourseInstance": {
      "@type": "CourseInstance",
      "courseMode": "online",
      "inLanguage": "ar-SA"
    },
    "teaches": course.lessons.map(lesson => lesson.name),
    "educationalLevel": "مبتدئ إلى محترف",
    "audience": {
      "@type": "EducationalAudience",
      "name": "طهاة المطاعم والشيفات"
    }
  }
}

/**
 * Generate ReviewSnippet schema for testimonials
 */
export function generateReviewSchema(review: {
  reviewBody: string
  author: string
  ratingValue: number
  company?: string
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    "reviewBody": review.reviewBody,
    "author": {
      "@type": "Person",
      "name": review.author,
      "worksFor": review.company ? {
        "@type": "Organization",
        "name": review.company
      } : undefined
    },
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": review.ratingValue,
      "bestRating": 5,
      "worstRating": 1
    },
    "itemReviewed": {
      "@type": "Organization",
      "name": siteConfig.brand,
      "@id": `https://${siteConfig.domain}/#organization`
    },
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brand
    },
    "datePublished": new Date().toISOString(),
    "inLanguage": "ar-SA"
  }
}

/**
 * Generate complete page schema combining multiple types
 */
export function generatePageSchema(pageType: string, pageData: any) {
  const schemas = []

  // Always include Organization and WebSite
  schemas.push(generateOrganizationSchema())
  schemas.push(generateWebSiteSchema())

  // Add page-specific schemas
  switch (pageType) {
    case 'product':
      if (pageData.product && pageData.category) {
        schemas.push(generateProductSchema(pageData.product, pageData.category))
      }
      break
    
    case 'blog':
      if (pageData.article) {
        schemas.push(generateArticleSchema(pageData.article))
      }
      break
    
    case 'city':
      if (pageData.cityName) {
        schemas.push(generateLocalBusinessSchema(pageData.cityName))
      }
      break
  }

  // Add breadcrumbs if provided
  if (pageData.breadcrumbs) {
    schemas.push(generateBreadcrumbSchema(pageData.breadcrumbs))
  }

  // Add FAQs if provided
  if (pageData.faqs) {
    schemas.push(generateFAQSchema(pageData.faqs))
  }

  return schemas
}

/**
 * Helper to generate all required schemas for a page
 */
export function getRequiredSchemas(route: string): string[] {
  const requiredSchemas = ['Organization', 'WebSite']

  if (route.includes('/products/')) {
    requiredSchemas.push('Product', 'BreadcrumbList')
    if (route.split('/').length === 4) { // Individual product
      requiredSchemas.push('FAQPage')
    }
  }

  if (route.includes('/locations/')) {
    requiredSchemas.push('LocalBusiness', 'BreadcrumbList')
  }

  if (route.includes('/blog')) {
    requiredSchemas.push('Blog', 'BreadcrumbList')
  }

  if (route.includes('/faq')) {
    requiredSchemas.push('FAQPage')
  }

  return requiredSchemas
}
