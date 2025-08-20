import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { categories } from '@/data/categories'
import { siteConfig } from '@/config/site'
import { getCityFromSlug } from '@/lib/city-helpers'
import JsonLd from '@/components/shared/json-ld'
import { MapPin, Clock, Truck, Phone } from 'lucide-react'

interface CityPageProps {
  params: {
    city: string
  }
}

export async function generateStaticParams() {
  const { getCitySlug } = await import('@/lib/city-helpers')
  return siteConfig.cities.map((city) => ({
    city: getCitySlug(city),
  }))
}



export async function generateMetadata({ params }: CityPageProps): Promise<Metadata> {
  const cityName = getCityFromSlug(params.city)
  const title = `توريد مواد غذائية للمطاعم في ${cityName}`
  const description = `توريد لحوم ودواجن وخضروات مجمدة للمطاعم والفنادق في ${cityName}. خدمة توصيل سريعة وموثوقة مع سلسلة تبريد متكاملة.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  }
}

export default function CityPage({ params }: CityPageProps) {
  const cityName = getCityFromSlug(params.city)
  
  if (!siteConfig.cities.includes(cityName) && !cityName) {
    notFound()
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "الرئيسية",
        "item": `https://${siteConfig.domain}`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "مناطق التوريد",
        "item": `https://${siteConfig.domain}/locations`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": cityName,
        "item": `https://${siteConfig.domain}/locations/${params.city}`
      }
    ]
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": siteConfig.brand,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": cityName,
      "addressCountry": "SA"
    },
    "telephone": siteConfig.phone,
    "serviceArea": {
      "@type": "City",
      "name": cityName
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "خدمات التوريد",
      "itemListElement": categories.map(category => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Product",
          "name": category.nameAr,
          "category": "Food"
        }
      }))
    }
  }

  // City-specific content
  const getCityInfo = (city: string) => {
    const cityData: { [key: string]: any } = {
      'الرياض': {
        districts: ['العليا', 'الملز', 'السليمانية', 'الربوة', 'الورود', 'حي الصحافة', 'الشميسي', 'النرجس', 'الياسمين', 'التعاون'],
        deliveryHours: '6 صباحاً - 11 مساءً',
        description: 'عاصمة المملكة ومركز الأعمال الرئيسي، نخدم جميع أحياء الرياض بتوريد يومي للمطاعم والفنادق. مع مستودعنا الرئيسي في الرياض، نوفر أسرع خدمة توريد وأوسع تشكيلة من المنتجات.',
        specialFeatures: ['مستودع رئيسي 15,000 متر مربع', 'فريق مختص من 25 موظف', 'خدمة طوارئ 24/7', 'توصيل خلال ساعتين', 'مكتب مبيعات مخصص'],
        majorClients: ['فنادق الرياض الكبرى', 'المطاعم الفاخرة', 'المطابخ المركزية', 'شركات التموين'],
        warehouseLocation: 'المنطقة الصناعية الثانية',
        deliveryVehicles: 35,
        coverage: 'جميع أحياء الرياض والمحافظات المجاورة'
      },
      'جدة': {
        districts: ['الحمراء', 'الزهراء', 'الرحاب', 'البلد', 'أبحر الشمالية', 'كورنيش جدة', 'الصفا', 'المروج', 'الواحة', 'بريمان'],
        deliveryHours: '6 صباحاً - 11 مساءً',
        description: 'عروس البحر الأحمر وبوابة الحرمين، نوفر خدمات متميزة للفنادق والمطاعم في جدة. موقعنا الاستراتيجي يخدم الحجاج والمعتمرين على مدار السنة.',
        specialFeatures: ['مستودع فرعي متطور', 'خدمة فنادق الحج والعمرة', 'توريد موسمي مكثف', 'فريق محترف متعدد اللغات', 'تغطية منطقة مكة'],
        majorClients: ['فنادق الحرم', 'مطاعم الكورنيش', 'منتجعات البحر الأحمر', 'مطاعم المولات'],
        warehouseLocation: 'منطقة الصناعات الغذائية',
        deliveryVehicles: 25,
        coverage: 'جدة الكبرى ومكة المكرمة والطائف'
      },
      'الدمام': {
        districts: ['الفردوس', 'الشاطئ', 'الجلوية', 'الأندلس', 'البديع', 'المنار', 'الصناعية', 'النور', 'السوق', 'النخيل'],
        deliveryHours: '6 صباحاً - 10 مساءً',
        description: 'لؤلؤة الخليج ومركز المنطقة الشرقية الاقتصادي، نخدم المطاعم والمؤسسات الغذائية. قاعدة انطلاقنا لخدمة المنطقة الشرقية بأكملها.',
        specialFeatures: ['تغطية شاملة للمنطقة الشرقية', 'فريق محلي خبير', 'خبرة 8 سنوات في المنطقة', 'أسعار تنافسية', 'خدمة الشركات البترولية'],
        majorClients: ['مطاعم الكورنيش', 'فنادق الأعمال', 'مجمعات الشركات', 'النوادي الاجتماعية'],
        warehouseLocation: 'المنطقة الصناعية الأولى',
        deliveryVehicles: 20,
        coverage: 'الدمام والخبر والظهران والقطيف'
      },
      'مكة المكرمة': {
        districts: ['العزيزية', 'المسفلة', 'جرول', 'الشوقية', 'النوارية', 'العتيبية'],
        deliveryHours: '5 صباحاً - 12 منتصف الليل',
        description: 'أم القرى والمدينة المقدسة، نوفر خدمات متميزة للفنادق التي تستضيف الحجاج والمعتمرين على مدار السنة.',
        specialFeatures: ['خدمة مميزة للحج والعمرة', 'توريد مكثف في المواسم', 'فريق متخصص في الفنادق', 'مرونة عالية في الطلبات', 'خدمة 24/7 في المواسم'],
        majorClients: ['فنادق منطقة الحرم', 'مؤسسات إطعام الحجاج', 'المطاعم القريبة من الحرم', 'فنادق طريق جدة'],
        warehouseLocation: 'منطقة المعيصم الصناعية',
        deliveryVehicles: 15,
        coverage: 'مكة المكرمة والمشاعر المقدسة'
      }
    }

    return cityData[city] || {
      districts: ['الحي الأول', 'الحي الثاني', 'الحي الثالث', 'المركز', 'الصناعية', 'التجاري'],
      deliveryHours: '6 صباحاً - 10 مساءً',
      description: `نخدم مدينة ${city} بأفضل خدمات التوريد للمطاعم والفنادق مع التزام كامل بالجودة والمواعيد.`,
      specialFeatures: ['خدمة موثوقة', 'توصيل سريع', 'جودة عالية', 'أسعار مناسبة', 'دعم محلي'],
      majorClients: ['المطاعم المحلية', 'الفنادق', 'المطابخ المركزية', 'شركات التموين'],
      warehouseLocation: 'منطقة تجارية رئيسية',
      deliveryVehicles: 10,
      coverage: `${city} والمناطق المجاورة`
    }
  }

  const cityInfo = getCityInfo(cityName)

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={localBusinessSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <nav className="flex mb-4 text-sm" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 space-x-reverse">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">الرئيسية</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><Link href="/locations" className="text-muted-foreground hover:text-foreground">مناطق التوريد</Link></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-foreground">{cityName}</li>
            </ol>
          </nav>
          
          <h1 className="text-4xl font-bold mb-4 flex items-center gap-3">
            <MapPin className="h-10 w-10 text-primary" />
            توريد مواد غذائية للمطاعم في {cityName}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {cityInfo.description}
          </p>
        </div>
      </section>

      {/* Service Features */}
      <section className="section">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-5">
            {cityInfo.specialFeatures.map((feature: string, index: number) => (
              <div key={index} className="text-center p-6 border rounded-lg bg-background">
                <div className="text-3xl mb-2">
                  {index === 0 ? '🏢' : index === 1 ? '👥' : index === 2 ? '⏰' : index === 3 ? '🚚' : '📞'}
                </div>
                <h3 className="font-semibold text-sm">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* City Statistics */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-8">إحصائيات خدماتنا في {cityName}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div className="bg-background rounded-lg p-6">
              <div className="text-4xl font-bold text-primary mb-2">{cityInfo.deliveryVehicles}</div>
              <p className="text-muted-foreground">شاحنة مبردة</p>
            </div>
            <div className="bg-background rounded-lg p-6">
              <div className="text-4xl font-bold text-primary mb-2">{cityInfo.districts.length}+</div>
              <p className="text-muted-foreground">حي نخدمه</p>
            </div>
            <div className="bg-background rounded-lg p-6">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">خدمة طوارئ</p>
            </div>
            <div className="bg-background rounded-lg p-6">
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">عميل راضٍ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Major Clients */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">عملاؤنا الرئيسيون في {cityName}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cityInfo.majorClients.map((clientType: string, index: number) => (
              <Card key={index} className="text-center p-6">
                <div className="text-2xl mb-2">
                  {clientType.includes('فندق') ? '🏨' : 
                   clientType.includes('مطعم') ? '🍽️' : 
                   clientType.includes('مطبخ') ? '👨‍🍳' : 
                   clientType.includes('شركة') ? '🏢' : '🏪'}
                </div>
                <h3 className="font-medium text-sm">{clientType}</h3>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Categories for City */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">فئات المنتجات المتوفرة في {cityName}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                className="group"
              >
                <Card className="h-full card-hover">
                  <CardHeader>
                    <CardTitle className="text-lg">{category.nameAr}</CardTitle>
                    <CardDescription>{category.descriptionAr}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Badge variant="outline">متوفر للتوريد في {cityName}</Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Delivery Info */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">معلومات التوريد في {cityName}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-primary" />
                  ساعات التوريد
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p>{cityInfo.deliveryHours}</p>
                <p className="text-sm text-muted-foreground mt-2">
                  يمكن ترتيب توريد خارج الساعات للطوارئ
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  الأحياء المخدومة
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1">
                  {cityInfo.districts.map((district: string) => (
                    <Badge key={district} variant="secondary" className="text-xs">
                      {district}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  نوافذ التسليم
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-1">
                  <li>• التسليم الصباحي: 6-9 ص</li>
                  <li>• التسليم المسائي: 4-7 م</li>
                  <li>• توريد طارئ: خلال ساعتين</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            جاهز للبدء في {cityName}؟
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            تواصل معنا اليوم واحصل على أفضل خدمات التوريد
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/rfq">اطلب عرض سعر</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                <Phone className="h-4 w-4 ml-2" />
                واتساب
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">أسئلة شائعة حول التوريد في {cityName}</h2>
          <div className="space-y-4">
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">هل تغطون جميع أحياء {cityName}؟</h3>
              <p className="text-sm text-muted-foreground">
                نعم، نغطي جميع الأحياء الرئيسية في {cityName} ونوصل للمناطق النائية حسب الترتيب المسبق.
              </p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">ما هي أوقات التوريد المتاحة؟</h3>
              <p className="text-sm text-muted-foreground">
                نوفر التوريد من {cityInfo.deliveryHours} مع إمكانية التوريد الطارئ خارج هذه الساعات.
              </p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">هل يمكن جدولة التوريد المنتظم؟</h3>
              <p className="text-sm text-muted-foreground">
                بالتأكيد، نوفر خدمة التوريد المجدول يومياً أو أسبوعياً حسب احتياجاتك.
              </p>
            </div>
            <div className="p-4 bg-muted/30 rounded-lg">
              <h3 className="font-semibold mb-2">ما هي رسوم التوصيل؟</h3>
              <p className="text-sm text-muted-foreground">
                رسوم التوصيل تعتمد على المنطقة والكمية، ونوفر توصيل مجاني للطلبات الكبيرة.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
