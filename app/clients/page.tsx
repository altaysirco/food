import { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'
import { 
  Star, 
  Users, 
  Building, 
  Coffee, 
  UtensilsCrossed,
  Crown,
  Quote
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'عملاؤنا - أكثر من 500 عميل راضٍ يثق بخدماتنا',
  description: 'تعرف على عملائنا من المطاعم والفنادق والمطابخ المركزية الذين يثقون بخدمات فودز سبلاي في توريد المواد الغذائية.',
  openGraph: {
    title: 'عملاؤنا - أكثر من 500 عميل راضٍ يثق بخدماتنا',
    description: 'تعرف على عملائنا من المطاعم والفنادق والمطابخ المركزية الذين يثقون بخدمات فودز سبلاي في توريد المواد الغذائية.',
  },
}

export default function ClientsPage() {
  const clientTypes = [
    {
      icon: UtensilsCrossed,
      title: 'المطاعم',
      count: '300+',
      description: 'مطاعم متنوعة من الوجبات السريعة إلى المطاعم الفاخرة',
      examples: ['مطاعم الوجبات السريعة', 'المطاعم العائلية', 'المطاعم الفاخرة', 'مطاعم الشاورما']
    },
    {
      icon: Building,
      title: 'الفنادق',
      count: '150+',
      description: 'فنادق من فئات مختلفة تعتمد على خدماتنا المتميزة',
      examples: ['فنادق 5 نجوم', 'الفنادق البوتيك', 'المنتجعات السياحية', 'فنادق الأعمال']
    },
    {
      icon: Users,
      title: 'المطابخ المركزية',
      count: '50+',
      description: 'شركات التموين والمطابخ المركزية الكبيرة',
      examples: ['شركات التموين', 'المطابخ المركزية', 'خدمات الطيران', 'المستشفيات']
    }
  ]

  const testimonials = [
    {
      name: 'أحمد العلي',
      position: 'مدير سلسلة مطاعم النخيل',
      company: 'مطاعم النخيل',
      rating: 5,
      text: 'نتعامل مع فودز سبلاي منذ 3 سنوات وهم أفضل مورد تعاملنا معه. الجودة ممتازة والتسليم دقيق.',
      category: 'مطاعم'
    },
    {
      name: 'فاطمة محمد',
      position: 'مديرة المشتريات',
      company: 'فندق الريتز',
      rating: 5,
      text: 'خدمة متميزة وموثوقية عالية. يلبون جميع احتياجاتنا بجودة استثنائية ومواعيد دقيقة.',
      category: 'فنادق'
    },
    {
      name: 'سالم الشهراني',
      position: 'المدير التنفيذي',
      company: 'شركة التموين المتحدة',
      rating: 5,
      text: 'شراكة ناجحة جداً. يساعدوننا في تلبية احتياجات عملائنا بأفضل جودة وأسعار تنافسية.',
      category: 'تموين'
    }
  ]

  const successStories = [
    {
      title: 'مطعم البيت الشامي',
      description: 'ساعدناهم في تقليل التكاليف بنسبة 15% مع تحسين جودة الأطباق',
      results: ['توفير 15% من التكاليف', 'تحسين جودة الأطباق', 'زيادة رضا العملاء'],
      period: '2022 - مستمر'
    },
    {
      title: 'فندق قصر الضيافة',
      description: 'حل مشكلة انقطاع الإمدادات وضمان توفر المواد على مدار السنة',
      results: ['ضمان الإمدادات المستمرة', 'تنويع مصادر التوريد', 'خدمة طوارئ 24/7'],
      period: '2021 - مستمر'
    },
    {
      title: 'مطابخ الرياض المركزية',
      description: 'تطوير نظام توريد مخصص يناسب احتياجاتهم الضخمة',
      results: ['نظام توريد مخصص', 'إدارة مخزون ذكية', 'تقارير شهرية مفصلة'],
      period: '2020 - مستمر'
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
        "name": "عملاؤنا",
        "item": `https://${siteConfig.domain}/clients`
      }
    ]
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.brand,
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.9",
      "reviewCount": "500",
      "bestRating": "5",
      "worstRating": "1"
    },
    "review": testimonials.map(testimonial => ({
      "@type": "Review",
      "reviewRating": {
        "@type": "Rating",
        "ratingValue": testimonial.rating,
        "bestRating": "5"
      },
      "author": {
        "@type": "Person",
        "name": testimonial.name
      },
      "reviewBody": testimonial.text
    }))
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={organizationSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">عملاؤنا الكرام</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            نفخر بخدمة أكثر من 500 عميل من المطاعم والفنادق والمطابخ المركزية في جميع أنحاء المملكة. 
            ثقتهم بنا هي أغلى ما نملك.
          </p>
          
          <div className="mt-8 flex flex-wrap justify-center gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">500+</div>
              <p className="text-muted-foreground">عميل راضٍ</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">4.9</div>
              <div className="flex justify-center mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-muted-foreground">تقييم العملاء</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary">95%</div>
              <p className="text-muted-foreground">نسبة الاحتفاظ</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Types */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">أنواع عملائنا</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {clientTypes.map((type, index) => {
              const Icon = type.icon
              return (
                <Card key={index} className="text-center h-full">
                  <CardHeader>
                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{type.title}</CardTitle>
                    <div className="text-4xl font-bold text-primary">{type.count}</div>
                    <CardDescription className="text-base">{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {type.examples.map((example, idx) => (
                        <li key={idx} className="flex items-center justify-center gap-2">
                          <span className="w-2 h-2 bg-primary rounded-full"></span>
                          <span className="text-sm text-muted-foreground">{example}</span>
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

      {/* Testimonials */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">ماذا يقول عملاؤنا</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="h-full">
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <Quote className="h-8 w-8 text-primary/20" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                      ))}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <h4 className="font-semibold">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.position}</p>
                    <p className="text-sm font-medium text-primary">{testimonial.company}</p>
                    <Badge variant="outline" className="mt-2">{testimonial.category}</Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Restaurant Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">عملاؤنا في صور</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/restaurant-food-supply.webp"
                alt="توريد للمطاعم"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">توريد للمطاعم</h3>
                <p className="text-sm opacity-90">خدمة شاملة للمطاعم العائلية</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/restaurant-food-supply-horeca.webp"
                alt="قطاع الفنادق والمطاعم"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">قطاع HORECA</h3>
                <p className="text-sm opacity-90">خدمات متخصصة للفنادق والمطاعم</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/restaurant-depot-wholesale.webp"
                alt="مستودع المطاعم - جملة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">مبيعات الجملة</h3>
                <p className="text-sm opacity-90">أسعار مميزة للكميات الكبيرة</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/variety-marinated-meat-display-counter.webp"
                alt="تشكيلة اللحوم المتبلة في العرض"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">تشكيلة متنوعة</h3>
                <p className="text-sm opacity-90">عرض جذاب للحوم المتبلة</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/chicken-restaurant-supply.webp"
                alt="توريد الدجاج للمطاعم"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">توريد الدواجن</h3>
                <p className="text-sm opacity-90">دجاج طازج عالي الجودة</p>
              </div>
            </div>
            
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/foodservice-wholesale.webp"
                alt="خدمات التوريد للمطاعم"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">خدمات شاملة</h3>
                <p className="text-sm opacity-90">حلول متكاملة للمطاعم</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">قصص نجاح</h2>
          <div className="space-y-8">
            {successStories.map((story, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="grid lg:grid-cols-3 gap-6">
                  <CardHeader className="lg:col-span-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Crown className="h-5 w-5 text-primary" />
                      <Badge variant="secondary">{story.period}</Badge>
                    </div>
                    <CardTitle className="text-xl">{story.title}</CardTitle>
                    <CardDescription className="text-base">
                      {story.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="lg:col-span-2 lg:pt-6">
                    <h4 className="font-semibold mb-4">النتائج المحققة:</h4>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {story.results.map((result, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-sm">{result}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Clients Choose Us */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">لماذا يختاروننا؟</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-6xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">دقة في التسليم</h3>
              <p className="text-primary-foreground/90">التزام 98% بمواعيد التسليم</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">⭐</div>
              <h3 className="text-xl font-semibold mb-2">جودة مضمونة</h3>
              <p className="text-primary-foreground/90">أعلى معايير الجودة والسلامة</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">🤝</div>
              <h3 className="text-xl font-semibold mb-2">شراكة حقيقية</h3>
              <p className="text-primary-foreground/90">نساعد في نمو أعمال عملائنا</p>
            </div>
            <div className="text-center">
              <div className="text-6xl mb-4">📞</div>
              <h3 className="text-xl font-semibold mb-2">دعم مستمر</h3>
              <p className="text-primary-foreground/90">خدمة عملاء 24/7</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Benefits */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">مزايا التعامل معنا</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">أسعار تنافسية</h3>
              <p className="text-sm text-muted-foreground">خصومات حجمية وعقود مرنة</p>
            </div>
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">تنوع المنتجات</h3>
              <p className="text-sm text-muted-foreground">أكثر من 100 منتج متنوع</p>
            </div>
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">مرونة في الدفع</h3>
              <p className="text-sm text-muted-foreground">خيارات دفع متعددة ومرنة</p>
            </div>
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">تغطية واسعة</h3>
              <p className="text-sm text-muted-foreground">نصل لجميع مدن المملكة</p>
            </div>
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">استشارات مجانية</h3>
              <p className="text-sm text-muted-foreground">نصائح من خبراء التوريد</p>
            </div>
            <div className="p-6 border rounded-lg text-center">
              <h3 className="font-semibold mb-2">تطوير مستمر</h3>
              <p className="text-sm text-muted-foreground">تحسين الخدمات باستمرار</p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Clients */}
      <section className="section bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            انضم إلى عائلة عملائنا الراضين
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            اكتشف لماذا يختار أكثر من 500 عميل الثقة بنا لتوفير احتياجاتهم من المواد الغذائية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/rfq">ابدأ التعاون معنا</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                تحدث مع مستشار
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
