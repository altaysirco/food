import { Metadata } from 'next'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'
import { 
  Users, 
  Award, 
  Truck, 
  Shield, 
  Target, 
  Heart,
  Calendar,
  MapPin,
  Phone,
  Star
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'من نحن - قصة نجاح في توريد المواد الغذائية',
  description: 'تعرف على قصة فودز سبلاي وكيف أصبحنا من أوثق موردي المواد الغذائية للمطاعم والفنادق في السعودية. خبرة تزيد عن 10 سنوات في التوريد.',
  openGraph: {
    title: 'من نحن - قصة نجاح في توريد المواد الغذائية',
    description: 'تعرف على قصة فودز سبلاي وكيف أصبحنا من أوثق موردي المواد الغذائية للمطاعم والفنادق في السعودية. خبرة تزيد عن 10 سنوات في التوريد.',
  },
}

export default function AboutPage() {
  const stats = [
    { icon: Users, label: 'عميل راضٍ', value: '500+', color: 'text-blue-600' },
    { icon: Truck, label: 'شاحنة مبردة', value: '100+', color: 'text-green-600' },
    { icon: MapPin, label: 'مدينة نغطيها', value: '15+', color: 'text-purple-600' },
    { icon: Calendar, label: 'سنوات خبرة', value: '10+', color: 'text-orange-600' },
  ]

  const values = [
    {
      icon: Shield,
      title: 'الجودة والأمان',
      description: 'نلتزم بأعلى معايير الجودة وسلامة الغذاء في جميع مراحل التوريد.',
      color: 'bg-blue-50 text-blue-600'
    },
    {
      icon: Heart,
      title: 'خدمة العملاء',
      description: 'نضع رضا عملائنا في المقدمة ونسعى دائماً لتجاوز توقعاتهم.',
      color: 'bg-red-50 text-red-600'
    },
    {
      icon: Target,
      title: 'الدقة والالتزام',
      description: 'نلتزم بالمواعيد والمواصفات المحددة مع عملائنا دون تأخير.',
      color: 'bg-green-50 text-green-600'
    },
    {
      icon: Award,
      title: 'التميز والإبداع',
      description: 'نسعى للتطوير المستمر وإيجاد حلول مبتكرة لاحتياجات عملائنا.',
      color: 'bg-purple-50 text-purple-600'
    }
  ]

  const team = [
    {
      name: 'أحمد محمد',
      position: 'المدير التنفيذي',
      experience: '15 سنة خبرة',
      description: 'خبير في إدارة سلاسل التوريد والأعمال التجارية'
    },
    {
      name: 'سارة أحمد',
      position: 'مديرة الجودة',
      experience: '12 سنة خبرة',
      description: 'متخصصة في ضمان الجودة وسلامة الغذاء'
    },
    {
      name: 'محمد علي',
      position: 'مدير العمليات',
      experience: '10 سنوات خبرة',
      description: 'خبير في اللوجستيات وإدارة المستودعات'
    }
  ]

  const certifications = [
    'شهادة الحلال - الهيئة السعودية للمواصفات',
    'شهادة HACCP - تحليل المخاطر ونقاط المراقبة الحرجة',
    'شهادة ISO 22000 - نظم إدارة سلامة الغذاء',
    'ترخيص هيئة الغذاء والدواء السعودية',
    'شهادة إدارة سلسلة التبريد',
    'شهادة أفضل ممارسات التوريد'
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
        "name": "من نحن",
        "item": `https://${siteConfig.domain}/about`
      }
    ]
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": siteConfig.brand,
    "url": `https://${siteConfig.domain}`,
    "logo": `https://${siteConfig.domain}/logo.png`,
    "description": "شركة رائدة في توريد اللحوم والدواجن المجمدة للمطاعم والفنادق في المملكة العربية السعودية",
    "foundingDate": "2014-01-01",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.baseCity,
      "addressCountry": "SA"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": siteConfig.phone,
      "contactType": "customer service",
      "availableLanguage": "ar"
    },
    "sameAs": [
      siteConfig.social.twitter,
      siteConfig.social.instagram,
      siteConfig.social.linkedin
    ]
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={organizationSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h1 className="text-4xl font-bold mb-4">من نحن</h1>
              <p className="text-lg text-muted-foreground mb-6">
                نحن {siteConfig.brand}، شركة رائدة في مجال توريد اللحوم والدواجن المجمدة 
                للمطاعم والفنادق في المملكة العربية السعودية منذ عام 2014.
              </p>
              <p className="text-muted-foreground mb-8">
                بدأنا رحلتنا بهدف واضح: أن نكون الشريك الموثوق للمطاعم والفنادق 
                في توفير أجود المواد الغذائية المجمدة بأعلى معايير الجودة والسلامة.
              </p>
              <Button size="lg" asChild>
                <Link href="/rfq">ابدأ التعاون معنا</Link>
              </Button>
            </div>
            <div className="relative h-[400px] lg:h-[500px]">
              <Image
                src="/images/cold-chain-logistics-and-solutions.webp"
                alt="سلسلة التبريد واللوجستيات"
                fill
                className="object-cover rounded-lg shadow-xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="section border-b">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="text-center">
                  <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-background border-2 ${stat.color}`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <p className="text-muted-foreground">{stat.label}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="section">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">قصتنا</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  بدأت قصة {siteConfig.brand} في عام 2014 عندما لاحظ مؤسسونا الحاجة إلى 
                  مورد موثوق للمواد الغذائية المجمدة عالية الجودة في السوق السعودي.
                </p>
                <p>
                  انطلقنا بفريق صغير ولكن بعزيمة كبيرة، ووضعنا نصب أعيننا هدفاً واضحاً: 
                  أن نصبح الخيار الأول للمطاعم والفنادق الباحثة عن الجودة والموثوقية.
                </p>
                <p>
                  اليوم، وبعد أكثر من عقد من العمل الدؤوب، أصبحنا نخدم أكثر من 500 عميل 
                  في أكثر من 15 مدينة، ونفخر بكوننا جزءاً من نجاح شركائنا.
                </p>
              </div>
            </div>
            <div className="relative h-[400px]">
              <Image
                src="/images/quality-inspection.webp"
                alt="فحص الجودة"
                fill
                className="object-cover rounded-lg"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">قيمنا ومبادئنا</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="text-center">
                  <CardHeader>
                    <div className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full ${value.color}`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="text-xl">{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Target className="h-8 w-8 text-primary" />
                  رؤيتنا
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  أن نكون الشريك الأول والأوثق للمطاعم والفنادق في المملكة العربية السعودية، 
                  ونساهم في نجاحهم من خلال توفير أجود المواد الغذائية المجمدة 
                  بأعلى معايير الجودة والخدمة.
                </p>
              </CardContent>
            </Card>

            <Card className="h-full">
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-3">
                  <Heart className="h-8 w-8 text-primary" />
                  مهمتنا
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-lg leading-relaxed">
                  توفير حلول متكاملة لتوريد المواد الغذائية المجمدة تتميز بالجودة العالية، 
                  الخدمة المتميزة، والالتزام بالمواعيد، مما يساعد عملاءنا على 
                  التركيز على نجاح أعمالهم.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">فريق العمل</h2>
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <CardHeader>
                  <div className="mx-auto mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-12 w-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">
                    {member.position}
                  </CardDescription>
                  <Badge variant="secondary">{member.experience}</Badge>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">مرافقنا ومستودعاتنا</h2>
          
          <div className="grid gap-6 lg:grid-cols-2 mb-12">
            <div className="relative h-96 overflow-hidden rounded-lg">
              <Image
                src="/images/industrial-refrigerator-warehouse.webp"
                alt="مستودع التبريد الصناعي"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 right-6 text-white">
                <h3 className="text-2xl font-bold mb-2">مستودعات التبريد الصناعية</h3>
                <p className="text-sm opacity-90">أحدث تقنيات التبريد والتحكم بالحرارة</p>
              </div>
            </div>

            <div className="relative h-96 overflow-hidden rounded-lg">
              <Image
                src="/images/refrigerator-warehouse.webp"
                alt="مستودع مبرد"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-6 right-6 text-white">
                <h3 className="text-2xl font-bold mb-2">مستودعات متطورة</h3>
                <p className="text-sm opacity-90">مساحات تخزين واسعة ومنظمة</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            <div className="relative h-40 overflow-hidden rounded-lg">
              <Image
                src="/images/forklift-warehouse-food.webp"
                alt="رافعة شوكية في مستودع الطعام"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                معدات متطورة
              </div>
            </div>

            <div className="relative h-40 overflow-hidden rounded-lg">
              <Image
                src="/images/cold-storage-warehouse.webp"
                alt="مستودع تخزين بارد"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                تخزين آمن
              </div>
            </div>

            <div className="relative h-40 overflow-hidden rounded-lg">
              <Image
                src="/images/refrigerated-trucks-back.webp"
                alt="مؤخرة الشاحنات المبردة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                أسطول نقل
              </div>
            </div>

            <div className="relative h-40 overflow-hidden rounded-lg">
              <Image
                src="/images/cold-chain-market.webp"
                alt="سوق سلسلة التبريد"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                خبرة السوق
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">شهاداتنا واعتماداتنا</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative h-[300px] bg-white rounded-lg p-4 shadow-md">
              <Image
                src="/images/haccp-certification.webp"
                alt="شهادة HACCP"
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-[300px] bg-white rounded-lg p-4 shadow-md">
              <Image
                src="/images/iso-22000-certification.webp"
                alt="شهادة ISO 22000"
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-[300px] bg-white rounded-lg p-4 shadow-md">
              <Image
                src="/images/halal-food-safety.webp"
                alt="شهادة الحلال وسلامة الغذاء"
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-[300px] bg-white rounded-lg p-4 shadow-md">
              <Image
                src="/images/halal-safety.webp"
                alt="سلامة الحلال"
                fill
                className="object-contain rounded-lg"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
            </div>
          </div>
          <div className="mt-8">
            <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Star className="h-4 w-4 text-primary flex-shrink-0" />
                  <span className="text-sm">{cert}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">لماذا نحن الخيار الأفضل؟</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <div className="text-center">
              <Shield className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">ضمان الجودة</h3>
              <p className="text-primary-foreground/90">
                منتجات معتمدة وحلال من أفضل المصادر العالمية
              </p>
            </div>
            <div className="text-center">
              <Truck className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">سلسلة تبريد متكاملة</h3>
              <p className="text-primary-foreground/90">
                نحافظ على الجودة من المصدر حتى التسليم
              </p>
            </div>
            <div className="text-center">
              <Users className="mx-auto h-12 w-12 mb-4" />
              <h3 className="text-xl font-semibold mb-2">خدمة عملاء متميزة</h3>
              <p className="text-primary-foreground/90">
                فريق محترف متاح 24/7 لخدمتكم
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            انضم إلى عائلة عملائنا الراضين
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            أكثر من 500 عميل يثقون بنا لتوفير احتياجاتهم من المواد الغذائية المجمدة. 
            كن جزءاً من قصة نجاحنا المشتركة.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/rfq">اطلب عرض سعر</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                <Phone className="h-4 w-4 ml-2" />
                تواصل معنا
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
