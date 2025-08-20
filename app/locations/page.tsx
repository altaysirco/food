import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/config/site'
import { getCitySlug } from '@/lib/city-helpers'
import JsonLd from '@/components/shared/json-ld'
import { MapPin, Truck, Clock, Phone } from 'lucide-react'

export const metadata: Metadata = {
  title: 'مناطق التوريد - نغطي جميع مدن المملكة',
  description: 'نوفر خدمات توريد اللحوم والدواجن المجمدة لجميع مدن المملكة العربية السعودية. توصيل سريع وموثوق للمطاعم والفنادق.',
  openGraph: {
    title: 'مناطق التوريد - نغطي جميع مدن المملكة',
    description: 'نوفر خدمات توريد اللحوم والدواجن المجمدة لجميع مدن المملكة العربية السعودية. توصيل سريع وموثوق للمطاعم والفنادق.',
  },
}

export default function LocationsPage() {
  const majorCities = [
    {
      name: 'الرياض',
      slug: 'riyadh',
      region: 'المنطقة الوسطى',
      description: 'العاصمة ومركز الأعمال الرئيسي',
      features: ['توصيل يومي', 'مستودع رئيسي', 'خدمة 24/7'],
    },
    {
      name: 'جدة',
      slug: 'jeddah',
      region: 'المنطقة الغربية',
      description: 'بوابة الحرمين وعاصمة الاقتصاد',
      features: ['توصيل يومي', 'مستودع فرعي', 'خدمة سريعة'],
    },
    {
      name: 'الدمام',
      slug: 'dammam',
      region: 'المنطقة الشرقية',
      description: 'مركز صناعي وتجاري رئيسي',
      features: ['توصيل يومي', 'تغطية شاملة', 'فريق محلي'],
    },
    {
      name: 'مكة المكرمة',
      slug: 'makkah',
      region: 'المنطقة الغربية',
      description: 'أم القرى ووجهة الحجاج والمعتمرين',
      features: ['خدمة خاصة للفنادق', 'توريد موسمي', 'مرونة عالية'],
    },
  ]

  const allCities = siteConfig.cities.map(city => ({
    name: city,
    slug: getCitySlug(city),
  }))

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
      }
    ]
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.brand,
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "serviceArea": siteConfig.cities.map(city => ({
      "@type": "City",
      "name": city,
      "containedInPlace": {
        "@type": "Country",
        "name": "Saudi Arabia"
      }
    }))
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={organizationSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">مناطق التوريد</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            نفخر بتغطية جميع مدن المملكة العربية السعودية بخدمات توريد موثوقة وسريعة. 
            من خلال شبكة لوجستية متطورة وأسطول من الشاحنات المبردة، نضمن وصول منتجاتنا طازجة ومحفوظة بأعلى معايير الجودة.
          </p>
        </div>
      </section>

      {/* Coverage Stats */}
      <section className="section border-b">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">{siteConfig.cities.length}+</div>
              <p className="text-muted-foreground">مدينة نغطيها</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">خدمة طوارئ</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">شاحنة مبردة</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5</div>
              <p className="text-muted-foreground">مستودعات رئيسية</p>
            </div>
          </div>
        </div>
      </section>

      {/* Major Cities */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">المدن الرئيسية</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {majorCities.map((city) => (
              <Link key={city.slug} href={`/locations/${city.slug}`} className="group">
                <Card className="h-full card-hover">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-xl flex items-center gap-2">
                          <MapPin className="h-5 w-5 text-primary" />
                          {city.name}
                        </CardTitle>
                        <CardDescription>{city.region}</CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-4">{city.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {city.features.map((feature, idx) => (
                        <Badge key={idx} variant="secondary">{feature}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Cities Grid */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">جميع المدن التي نغطيها</h2>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {allCities.map((city) => (
              <Link
                key={city.slug}
                href={`/locations/${city.slug}`}
                className="group"
              >
                <Card className="h-full card-hover">
                  <CardContent className="p-6">
                    <h3 className="font-semibold flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-muted-foreground group-hover:text-primary" />
                      {city.name}
                    </h3>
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
          <h2 className="text-3xl font-bold text-center mb-12">كيف نضمن التوصيل الآمن</h2>
          <div className="grid gap-8 md:grid-cols-3">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Truck className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">أسطول حديث</h3>
              <p className="text-sm text-muted-foreground">
                شاحنات مبردة مجهزة بأحدث أنظمة التبريد والتتبع
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Clock className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">التزام بالمواعيد</h3>
              <p className="text-sm text-muted-foreground">
                نلتزم بمواعيد التسليم المحددة مع العملاء بدقة عالية
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Phone className="h-8 w-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">تواصل مستمر</h3>
              <p className="text-sm text-muted-foreground">
                تحديثات مستمرة عن حالة الطلب ووقت الوصول المتوقع
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Distribution Network Gallery */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">شبكة التوزيع على مستوى المملكة</h2>
          <p className="text-center text-muted-foreground mb-8 max-w-3xl mx-auto">
            نفخر بشبكة توزيع متطورة تغطي جميع مناطق المملكة، مع أسطول من الشاحنات المبردة ومستودعات استراتيجية 
            لضمان وصول منتجاتنا طازجة وآمنة إلى عملائنا في جميع المدن.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/refrigerated-trucks.webp"
                alt="شاحنات مبردة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">أسطول الشاحنات المبردة</h3>
                <p className="text-sm opacity-90">100+ شاحنة مجهزة بأحدث التقنيات</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/cold-chain-logistics-and-solutions.webp"
                alt="حلول سلسلة التبريد واللوجستيات"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">حلول لوجستية متكاملة</h3>
                <p className="text-sm opacity-90">من الاستلام حتى التسليم</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/cold-chain.webp"
                alt="سلسلة التبريد"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">سلسلة تبريد محكمة</h3>
                <p className="text-sm opacity-90">مراقبة مستمرة للحرارة</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/loading-dock.webp"
                alt="منصة التحميل"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">منصات تحميل متطورة</h3>
                <p className="text-sm opacity-90">تحميل وتفريغ سريع وآمن</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/goods-receiving.webp"
                alt="استلام البضائع"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">استلام وفحص دقيق</h3>
                <p className="text-sm opacity-90">فحص شامل لكل وارد</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/pallet-wrapping.webp"
                alt="تغليف الطبليات"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">تغليف وحماية</h3>
                <p className="text-sm opacity-90">تغليف محكم لحماية المنتجات</p>
              </div>
            </div>
          </div>

          <div className="mt-12 bg-background rounded-lg p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">شبكة توزيع على مستوى المملكة</h3>
            <p className="text-muted-foreground max-w-3xl mx-auto">
              من خلال 5 مستودعات رئيسية موزعة استراتيجياً في المملكة، نضمن تغطية شاملة وسريعة لجميع المدن والمحافظات. 
              شبكة لوجستية متطورة تضمن وصول منتجاتنا إليكم في الوقت المحدد مع الحفاظ على أعلى معايير الجودة.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            نصل إليك أينما كنت
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            احصل على أفضل خدمات التوريد في مدينتك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Badge variant="secondary" className="text-base px-6 py-3">
              <Phone className="h-4 w-4 ml-2" />
              اتصل بنا: {siteConfig.phone}
            </Badge>
          </div>
        </div>
      </section>
    </>
  )
}
