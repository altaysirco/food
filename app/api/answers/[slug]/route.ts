import { NextRequest, NextResponse } from 'next/server'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { siteConfig } from '@/config/site'

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { slug } = params

  try {
    // First check if it's a product
    const product = products.find(p => p.slug === slug)
    if (product) {
      const category = categories.find(c => c.slug === product.category)
      
      const productFacts = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": product.nameAr,
        "alternateName": product.synonyms || [],
        "category": category?.nameAr,
        "origin": product.origin || "Mixed sources",
        "storage": product.storage === 'Frozen' ? 'مجمد في -18°م أو أقل' : 'مبرد في درجة حرارة مناسبة',
        "packaging": product.pack || 'عبوات متنوعة حسب الطلب',
        "usage": product.shortUse || `يستخدم في تحضير الأطباق المختلفة في المطاعم والفنادق`,
        "availability": 'متوفر للتوريد اليومي والأسبوعي',
        "targetMarket": 'المطاعم والفنادق والمطابخ المركزية',
        "qualityCertifications": ['حلال معتمد', 'HACCP', 'ISO 22000'],
        "logistics": 'سلسلة تبريد متكاملة من المصدر حتى التسليم',
        "serviceAreas": siteConfig.cities,
        "supplier": siteConfig.brand,
        "contactInfo": {
          "phone": siteConfig.phone,
          "email": siteConfig.email,
          "whatsapp": siteConfig.whatsapp
        }
      }

      return NextResponse.json(productFacts, {
        headers: {
          'Content-Type': 'application/ld+json',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      })
    }

    // Check if it's a category
    const category = categories.find(c => c.slug === slug)
    if (category) {
      const categoryProducts = products.filter(p => p.category === category.slug)
      const origins = Array.from(new Set(categoryProducts.map(p => p.origin).filter(Boolean)))
      
      const categoryFacts = {
        "@context": "https://schema.org",
        "@type": "ProductCategory",
        "name": category.nameAr,
        "description": category.descriptionAr,
        "numberOfProducts": categoryProducts.length,
        "productOrigins": origins,
        "storageType": categoryProducts[0]?.storage === 'Frozen' ? 'مجمد' : 'متنوع',
        "targetMarket": 'المطاعم والفنادق والمطابخ المركزية في السعودية',
        "features": [
          'جودة عالمية مضمونة',
          'شهادات حلال معتمدة',
          'سلسلة تبريد متكاملة',
          'توريد منتظم وموثوق',
          'أسعار تنافسية'
        ],
        "availableProducts": categoryProducts.map(p => ({
          "name": p.nameAr,
          "slug": p.slug,
          "origin": p.origin
        })),
        "serviceAreas": siteConfig.cities,
        "supplier": siteConfig.brand,
        "contactInfo": {
          "phone": siteConfig.phone,
          "email": siteConfig.email,
          "whatsapp": siteConfig.whatsapp
        }
      }

      return NextResponse.json(categoryFacts, {
        headers: {
          'Content-Type': 'application/ld+json',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      })
    }

    // Check if it's a city/location
    const { getCityFromSlug } = await import('@/lib/city-helpers')
    const cityName = getCityFromSlug(slug)
    
    if (cityName) {
      const locationFacts = {
        "@context": "https://schema.org",
        "@type": "LocalBusiness",
        "name": `${siteConfig.brand} - ${cityName}`,
        "address": {
          "@type": "PostalAddress",
          "addressLocality": cityName,
          "addressCountry": "SA"
        },
        "serviceArea": cityName,
        "servicesOffered": [
          'توريد لحوم مجمدة',
          'توريد دواجن',
          'توريد خضروات مجمدة',
          'توريد شاورما جاهزة',
          'مستلزمات مطابخ'
        ],
        "deliveryHours": 'من 6 صباحاً حتى 11 مساءً',
        "emergencyService": 'خدمة طوارئ خلال 4-6 ساعات',
        "deliveryFrequency": ['يومي', 'أسبوعي', 'شهري'],
        "storageCapability": 'مستودعات مبردة ومجمدة',
        "vehicleFleet": 'شاحنات مبردة مجهزة',
        "certifications": ['HACCP', 'ISO 22000', 'شهادة الحلال'],
        "contactInfo": {
          "phone": siteConfig.phone,
          "email": siteConfig.email,
          "whatsapp": siteConfig.whatsapp
        }
      }

      return NextResponse.json(locationFacts, {
        headers: {
          'Content-Type': 'application/ld+json',
          'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
      })
    }

    // Return 404 for unknown slugs
    return NextResponse.json(
      { error: 'Resource not found' },
      { status: 404 }
    )

  } catch (error) {
    console.error('Answers API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
