import { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'
import { FileCheck, Truck, Snowflake, Package, Clock, Shield } from 'lucide-react'

export const metadata: Metadata = {
  title: 'خدماتنا - توريد وحلول متكاملة للمطاعم والفنادق',
  description: 'نوفر خدمات توريد متكاملة للمطاعم والفنادق تشمل التوريد بعقود مرنة، سلسلة تبريد متكاملة، تجهيزات حسب الطلب، وتغطية جميع مدن المملكة.',
  openGraph: {
    title: 'خدماتنا - توريد وحلول متكاملة للمطاعم والفنادق',
    description: 'نوفر خدمات توريد متكاملة للمطاعم والفنادق تشمل التوريد بعقود مرنة، سلسلة تبريد متكاملة، تجهيزات حسب الطلب، وتغطية جميع مدن المملكة.',
  },
}

export default function ServicesPage() {
  const services = [
    {
      icon: FileCheck,
      title: 'توريد بعقود مرنة',
      description: 'نوفر عقود توريد مرنة تناسب احتياجات عملك، سواء كانت يومية أو أسبوعية أو شهرية.',
      features: [
        'عقود قصيرة وطويلة المدى',
        'أسعار تنافسية ثابتة',
        'إمكانية تعديل الكميات',
        'شروط دفع ميسرة'
      ]
    },
    {
      icon: Snowflake,
      title: 'سلسلة التبريد',
      description: 'نضمن الحفاظ على جودة المنتجات من خلال سلسلة تبريد متكاملة من المصدر حتى التسليم.',
      features: [
        'مستودعات مبردة حديثة',
        'شاحنات مجهزة بأنظمة تبريد',
        'مراقبة درجة الحرارة على مدار الساعة',
        'ضمان عدم انقطاع سلسلة التبريد'
      ]
    },
    {
      icon: Package,
      title: 'تجهيزات حسب الطلب',
      description: 'نوفر خدمات التقطيع والتجهيز حسب احتياجات مطبخك لتوفير الوقت والجهد.',
      features: [
        'تقطيع احترافي حسب المواصفات',
        'تعبئة مخصصة للمطاعم',
        'تجهيز طلبات خاصة',
        'معايير نظافة عالية'
      ]
    },
    {
      icon: Truck,
      title: 'حزم التشغيل',
      description: 'حلول متكاملة للمطاعم الجديدة تشمل جميع احتياجات المطبخ من اللحوم والدواجن والخضروات.',
      features: [
        'باقات شاملة للمطاعم الجديدة',
        'استشارات مجانية',
        'توفير قوائم الموردين',
        'دعم فني مستمر'
      ]
    },
    {
      icon: Clock,
      title: 'تغطية المدن',
      description: 'نغطي جميع مدن المملكة بخدمات توريد سريعة وموثوقة.',
      features: [
        'توصيل لجميع المدن الرئيسية',
        'جدولة دقيقة للتسليم',
        'توريد طارئ خلال 24 ساعة',
        'تتبع الشحنات'
      ]
    },
    {
      icon: Shield,
      title: 'الاعتمادات',
      description: 'حاصلون على جميع الشهادات والاعتمادات المطلوبة لضمان جودة وسلامة المنتجات.',
      features: [
        'شهادات الحلال المعتمدة',
        'شهادة HACCP',
        'شهادة ISO 22000',
        'تراخيص هيئة الغذاء والدواء'
      ]
    }
  ]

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
        "name": "الخدمات",
        "item": `https://${siteConfig.domain}/services`
      }
    ]
  }

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": "Food Supply Services",
    "provider": {
      "@type": "Organization",
      "name": siteConfig.brand
    },
    "areaServed": {
      "@type": "Country",
      "name": "Saudi Arabia"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "خدمات التوريد",
      "itemListElement": services.map(service => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": service.title,
          "description": service.description
        }
      }))
    }
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">خدماتنا</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            نقدم حلولاً متكاملة لتوريد المواد الغذائية للمطاعم والفنادق، مع التركيز على الجودة والموثوقية وسرعة التوصيل.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="h-full">
                  <CardHeader>
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-xl mb-2">{service.title}</CardTitle>
                        <CardDescription className="text-base">
                          {service.description}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-primary mt-0.5">✓</span>
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">كيف نعمل</h2>
          <div className="grid gap-8 md:grid-cols-4">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                1
              </div>
              <h3 className="font-semibold mb-2">استقبال الطلب</h3>
              <p className="text-sm text-muted-foreground">
                نستقبل طلبك عبر الموقع أو الهاتف أو الواتساب
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                2
              </div>
              <h3 className="font-semibold mb-2">تأكيد المواصفات</h3>
              <p className="text-sm text-muted-foreground">
                نتواصل معك لتأكيد الكميات والمواصفات المطلوبة
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                3
              </div>
              <h3 className="font-semibold mb-2">التجهيز والتعبئة</h3>
              <p className="text-sm text-muted-foreground">
                نجهز الطلب حسب المواصفات مع الحفاظ على سلسلة التبريد
              </p>
            </div>
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground text-2xl font-bold">
                4
              </div>
              <h3 className="font-semibold mb-2">التوصيل في الموعد</h3>
              <p className="text-sm text-muted-foreground">
                نوصل الطلب في الموعد المحدد بشاحنات مبردة
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Operations Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">عملياتنا في الصور</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/forklift-warehouse.webp"
                alt="مستودعات بالرافعات الشوكية"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">إدارة المستودعات</h3>
                <p className="text-sm opacity-90">رافعات شوكية ونظام تخزين متطور</p>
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
                <h3 className="font-semibold">منصات التحميل</h3>
                <p className="text-sm opacity-90">تحميل وتفريغ آمن ومنظم</p>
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
                <h3 className="font-semibold">استلام البضائع</h3>
                <p className="text-sm opacity-90">فحص وتسجيل دقيق للوارد</p>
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
                <h3 className="font-semibold">تغليف محكم</h3>
                <p className="text-sm opacity-90">تغليف آمن للنقل والتوزيع</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/temperature-controlled-cold-storage-room.webp"
                alt="غرف التبريد المتحكم بدرجة الحرارة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">تحكم دقيق بالحرارة</h3>
                <p className="text-sm opacity-90">غرف تبريد متطورة</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/food-cartons-refrigerated-truck.webp"
                alt="تحميل الكراتين في الشاحنة المبردة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">النقل المبرد</h3>
                <p className="text-sm opacity-90">شاحنات مجهزة بأحدث التقنيات</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">لماذا تختارنا</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="font-semibold mb-2 text-lg">خبرة طويلة</h3>
              <p className="text-muted-foreground">
                أكثر من 10 سنوات في مجال توريد المواد الغذائية للمطاعم والفنادق
              </p>
            </div>
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">⭐</div>
              <h3 className="font-semibold mb-2 text-lg">جودة مضمونة</h3>
              <p className="text-muted-foreground">
                منتجات عالية الجودة من أفضل المصادر العالمية مع شهادات معتمدة
              </p>
            </div>
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">💰</div>
              <h3 className="font-semibold mb-2 text-lg">أسعار تنافسية</h3>
              <p className="text-muted-foreground">
                نوفر أفضل الأسعار مع الحفاظ على أعلى معايير الجودة
              </p>
            </div>
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="font-semibold mb-2 text-lg">توصيل سريع</h3>
              <p className="text-muted-foreground">
                خدمة توصيل سريعة وموثوقة لجميع مدن المملكة
              </p>
            </div>
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="font-semibold mb-2 text-lg">دعم مستمر</h3>
              <p className="text-muted-foreground">
                فريق دعم متخصص لخدمتك على مدار الساعة
              </p>
            </div>
            <div className="text-center p-6 bg-background rounded-lg">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="font-semibold mb-2 text-lg">مرونة في التعامل</h3>
              <p className="text-muted-foreground">
                عقود مرنة وإمكانية تعديل الطلبات حسب احتياجاتك
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">شهاداتنا واعتماداتنا</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="mb-2">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  شهادة الحلال
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">معتمدة من الجهات المختصة</p>
            </div>
            <div className="text-center">
              <div className="mb-2">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  HACCP
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">نظام تحليل المخاطر</p>
            </div>
            <div className="text-center">
              <div className="mb-2">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  ISO 22000
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">نظام إدارة سلامة الغذاء</p>
            </div>
            <div className="text-center">
              <div className="mb-2">
                <Badge variant="secondary" className="text-lg px-4 py-2">
                  هيئة الغذاء والدواء
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">مرخص من SFDA</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            ابدأ التعاون معنا اليوم
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            دعنا نكون شريكك الموثوق في توريد المواد الغذائية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/rfq">اطلب عرض سعر</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/products">تصفح المنتجات</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
