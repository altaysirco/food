import { Metadata } from 'next'
import Image from 'next/image'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import JsonLd from '@/components/shared/json-ld'
import ImageGallery from '@/components/shared/image-gallery'
import { siteConfig } from '@/config/site'
import { Camera, Eye, Download } from 'lucide-react'

export const metadata: Metadata = {
  title: 'معرض الصور - اكتشف منتجاتنا ومرافقنا',
  description: 'تصفح معرض صور شامل لمنتجاتنا من اللحوم والدواجن المجمدة، مرافق التبريد، وعمليات التوريد في فودز سبلاي.',
  openGraph: {
    title: 'معرض الصور - اكتشف منتجاتنا ومرافقنا',
    description: 'تصفح معرض صور شامل لمنتجاتنا من اللحوم والدواجن المجمدة، مرافق التبريد، وعمليات التوريد في فودز سبلاي.',
  },
}

export default function GalleryPage() {
  const galleries = [
    {
      title: 'منتجات اللحوم المجمدة',
      description: 'تشكيلة واسعة من أجود اللحوم المجمدة',
      images: [
        { src: '/images/frozen-beef-cuts.webp', alt: 'قطع لحم بقري مجمدة', title: 'قطع لحم بقري مختارة' },
        { src: '/images/frozen-beef-silverside-brazil.webp', alt: 'سلفر سايد برازيلي', title: 'سلفر سايد برازيلي مجمد' },
        { src: '/images/frozen-beef-tenderloin-brazil.webp', alt: 'تندر ليون برازيلي', title: 'تندر ليون برازيلي عالي الجودة' },
        { src: '/images/frozen-beef-oxtail-brazil.webp', alt: 'ذيل بقر برازيلي', title: 'ذيل بقر برازيلي للشوربات' },
        { src: '/images/frozen-beef-shank-hind.webp', alt: 'موزة خلفية مجمدة', title: 'موزة خلفية للطبخ البطيء' },
        { src: '/images/frozen-beef-tender-india.webp', alt: 'تندر لحم هندي', title: 'تندر لحم هندي طري' },
      ]
    },
    {
      title: 'منتجات الدواجن',
      description: 'دجاج طازج مجمد بأعلى المعايير',
      images: [
        { src: '/images/frozen-chicken-breast-fillets.webp', alt: 'فيليه صدور دجاج', title: 'فيليه صدور دجاج منزوعة العظم' },
        { src: '/images/frozen-chicken-breast-russia.webp', alt: 'صدور دجاج روسي', title: 'صدور دجاج روسي مجمدة' },
        { src: '/images/frozen-whole-chicken.webp', alt: 'دجاج كامل مجمد', title: 'دجاج كامل مجمد طازج' },
        { src: '/images/chicken-food-white-background-vegetable.webp', alt: 'دجاج مع خضروات', title: 'دجاج طازج مع خضروات' },
        { src: '/images/poulet-chicken.webp', alt: 'دجاج طازج', title: 'دجاج طازج عالي الجودة' },
        { src: '/images/chicken-liver.webp', alt: 'كبدة دجاج', title: 'كبدة دجاج طازجة' },
      ]
    },
    {
      title: 'منتجات الخروف',
      description: 'لحوم خروف متنوعة للمشاوي والطبخ',
      images: [
        { src: '/images/frozen-lamb-cuts-assortment.webp', alt: 'تشكيلة لحوم خروف', title: 'تشكيلة متنوعة من لحوم الخروف' },
        { src: '/images/frozen-lamb-chops.webp', alt: 'قطع خروف', title: 'قطع خروف للمشاوي' },
        { src: '/images/frozen-lamb-leg-bone-in.webp', alt: 'فخذ خروف بالعظم', title: 'فخذ خروف بالعظم للشوي' },
        { src: '/images/frozen-lamb-ribs.webp', alt: 'ريش خروف', title: 'ريش خروف للمشاوي' },
        { src: '/images/frozen-lamb-liver.webp', alt: 'كبدة خروف', title: 'كبدة خروف طازجة' },
        { src: '/images/lamb-leg-bone-in.webp', alt: 'فخذ خروف', title: 'فخذ خروف طازج' },
      ]
    },
    {
      title: 'الخضروات المجمدة',
      description: 'خضروات طازجة مجمدة محتفظة بقيمتها الغذائية',
      images: [
        { src: '/images/frozen-green-peas.webp', alt: 'بازلاء خضراء مجمدة', title: 'بازلاء خضراء مجمدة طازجة' },
        { src: '/images/frozen-green-peas-premium.webp', alt: 'بازلاء مميزة', title: 'بازلاء خضراء مميزة' },
        { src: '/images/frozen-eggplant-slices.webp', alt: 'شرائح باذنجان مجمدة', title: 'شرائح باذنجان جاهزة للطبخ' },
        { src: '/images/frozen-okra-whole.webp', alt: 'بامية كاملة مجمدة', title: 'بامية كاملة مجمدة' },
        { src: '/images/okra-whole.webp', alt: 'بامية طازجة', title: 'بامية طازجة قبل التجميد' },
        { src: '/images/eggplant-slices.webp', alt: 'شرائح باذنجان', title: 'شرائح باذنجان طازجة' },
      ]
    },
    {
      title: 'منتجات الشاورما',
      description: 'شاورما جاهزة للشوي من أفضل الماركات',
      images: [
        { src: '/images/beef-shawarma.webp', alt: 'شاورما لحم', title: 'شاورما لحم جاهزة للشوي' },
        { src: '/images/frozen-beef-shawarma.webp', alt: 'شاورما لحم مجمدة', title: 'شاورما لحم مجمدة معبأة' },
        { src: '/images/chicken-shawarma-cone-skewer.webp', alt: 'شاورما دجاج مخروط', title: 'شاورما دجاج على المخروط' },
        { src: '/images/frozen-chicken-shawarma-cone-skewer.webp', alt: 'شاورما دجاج مجمدة', title: 'شاورما دجاج مجمدة جاهزة' },
        { src: '/images/slicing-shawarma.webp', alt: 'تقطيع الشاورما', title: 'تقطيع الشاورما للتقديم' },
        { src: '/images/slicing-shawarma-for-serving.webp', alt: 'تقطيع شاورما للتقديم', title: 'شرائح شاورما جاهزة للتقديم' },
      ]
    },
    {
      title: 'البطاطس المجمدة',
      description: 'بطاطس مجمدة بأشكال مختلفة للمطاعم',
      images: [
        { src: '/images/frozen-french-fries-foodservice.webp', alt: 'بطاطس مقلية مجمدة', title: 'بطاطس مقلية للمطاعم' },
        { src: '/images/frozen-french-fries-2-5kg-foodservice.webp', alt: 'بطاطس 2.5 كيلو', title: 'بطاطس مجمدة عبوة 2.5 كيلو' },
      ]
    },
    {
      title: 'مستلزمات المطبخ',
      description: 'زيوت وطحينة ومستلزمات أساسية',
      images: [
        { src: '/images/vegetable-frying-oil-foodservice.webp', alt: 'زيت قلي نباتي', title: 'زيت قلي نباتي للمطاعم' },
        { src: '/images/vegetable-frying-oil-foodservice-types.webp', alt: 'أنواع زيوت القلي', title: 'أنواع مختلفة من زيوت القلي' },
        { src: '/images/sesame-tahini-jar.webp', alt: 'برطمان طحينة سمسم', title: 'طحينة سمسم عالية الجودة' },
        { src: '/images/sesame-tahini-jar-perfect.webp', alt: 'طحينة مثالية', title: 'طحينة مثالية للمطاعم' },
        { src: '/images/sesame-tahini-jar-bucket.webp', alt: 'دلو طحينة', title: 'طحينة بعبوات كبيرة' },
      ]
    },
    {
      title: 'عمليات التبريد واللوجستيات',
      description: 'مرافقنا وعمليات سلسلة التبريد',
      images: [
        { src: '/images/cold-chain-logistics-and-solutions.webp', alt: 'حلول سلسلة التبريد', title: 'حلول سلسلة التبريد المتكاملة' },
        { src: '/images/refrigerated-trucks.webp', alt: 'شاحنات مبردة', title: 'أسطول الشاحنات المبردة' },
        { src: '/images/industrial-refrigerator-warehouse.webp', alt: 'مستودع تبريد صناعي', title: 'مستودع التبريد الصناعي' },
        { src: '/images/cold-storage-warehouse.webp', alt: 'مستودع تخزين بارد', title: 'مستودع التخزين البارد' },
        { src: '/images/loading-dock.webp', alt: 'منصة تحميل', title: 'منصة التحميل والتفريغ' },
        { src: '/images/goods-receiving.webp', alt: 'استلام البضائع', title: 'عمليات استلام البضائع' },
      ]
    },
    {
      title: 'خدمات المطاعم والفنادق',
      description: 'صور من خدماتنا للمطاعم والفنادق',
      images: [
        { src: '/images/restaurant-food-supply.webp', alt: 'توريد للمطاعم', title: 'خدمات التوريد للمطاعم' },
        { src: '/images/restaurant-food-supply-horeca.webp', alt: 'توريد هوريكا', title: 'خدمات قطاع HORECA' },
        { src: '/images/foodservice-wholesale.webp', alt: 'خدمات الجملة', title: 'خدمات الجملة للمطاعم' },
        { src: '/images/foodservice-wholesale-supply-central-kitchens.webp', alt: 'توريد للمطابخ المركزية', title: 'خدمات المطابخ المركزية' },
        { src: '/images/restaurant-depot-wholesale.webp', alt: 'مستودع المطاعم', title: 'مستودع توريد المطاعم' },
        { src: '/images/variety-marinated-meat-display-counter.webp', alt: 'عرض اللحوم المتبلة', title: 'عرض متنوع للحوم المتبلة' },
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
        "name": "معرض الصور",
        "item": `https://${siteConfig.domain}/gallery`
      }
    ]
  }

  const imageCollectionSchema = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    "name": `معرض صور ${siteConfig.brand}`,
    "description": "معرض شامل لمنتجاتنا ومرافقنا وعمليات التوريد",
    "url": `https://${siteConfig.domain}/gallery`,
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brand
    }
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={imageCollectionSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container text-center">
          <Camera className="mx-auto h-16 w-16 text-primary mb-4" />
          <h1 className="text-4xl font-bold mb-4">معرض الصور</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            اكتشف منتجاتنا ومرافقنا من خلال مجموعة شاملة من الصور عالية الجودة. 
            تصفح مكتبة صور متكاملة تُظهر جودة منتجاتنا وتطور مرافقنا.
          </p>
        </div>
      </section>

      {/* Gallery Statistics */}
      <section className="section border-b">
        <div className="container">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">صورة عالية الجودة</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">8</div>
              <p className="text-muted-foreground">فئات مختلفة</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">6</div>
              <p className="text-muted-foreground">فيديوهات تعريفية</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">32</div>
              <p className="text-muted-foreground">منتج مختلف</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Sections */}
      {galleries.map((gallery, index) => (
        <section key={index} className={`section ${index % 2 === 1 ? 'bg-muted/30' : ''}`}>
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">{gallery.title}</h2>
              <p className="text-lg text-muted-foreground">{gallery.description}</p>
            </div>
            
            <ImageGallery 
              images={gallery.images}
              className="sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4"
            />
          </div>
        </section>
      ))}

      {/* Cooking and Preparation Gallery */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">الطبخ والتحضير</h2>
          <p className="text-center text-muted-foreground mb-8">
            شاهد كيف تُحضر الأطباق اللذيذة باستخدام منتجاتنا
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden card-hover">
              <div className="relative h-64">
                <Image
                  src="/images/garlic-herb-roast-chicken.webp"
                  alt="دجاج محمر بالثوم والأعشاب"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">دجاج محمر بالأعشاب</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  وصفة مميزة للدجاج المحمر بالثوم والأعشاب الطازجة
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-64">
                <Image
                  src="/images/slow-cooker-beef-riblets.webp"
                  alt="ريش لحم بطيئة الطبخ"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">ريش لحم بطيئة</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  ريش لحم طرية مطبوخة ببطء للحصول على أفضل طعم
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-64">
                <Image
                  src="/images/parmesan-crusted-chicken-recipe.webp"
                  alt="دجاج بارميزان مقرمش"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">دجاج بارميزان</h3>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  طبق إيطالي كلاسيكي بطعم مميز ومقرمش
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quality Assurance Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">ضمان الجودة والسلامة</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="relative h-40 w-40 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/quality-inspection.webp"
                  alt="فحص الجودة"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <h3 className="font-semibold mb-2">فحص الجودة</h3>
              <p className="text-sm text-muted-foreground">فحص دقيق لجميع المنتجات</p>
            </div>

            <div className="text-center">
              <div className="relative h-40 w-40 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/food-safety.webp"
                  alt="سلامة الغذاء"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <h3 className="font-semibold mb-2">سلامة الغذاء</h3>
              <p className="text-sm text-muted-foreground">تطبيق أعلى معايير السلامة</p>
            </div>

            <div className="text-center">
              <div className="relative h-40 w-40 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/haccp-certification.webp"
                  alt="شهادة HACCP"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <h3 className="font-semibold mb-2">معايير HACCP</h3>
              <p className="text-sm text-muted-foreground">نظام تحليل المخاطر المعتمد</p>
            </div>

            <div className="text-center">
              <div className="relative h-40 w-40 mx-auto mb-4 rounded-lg overflow-hidden">
                <Image
                  src="/images/halal-food-safety.webp"
                  alt="سلامة الطعام الحلال"
                  fill
                  className="object-cover"
                  sizes="160px"
                />
              </div>
              <h3 className="font-semibold mb-2">شهادات الحلال</h3>
              <p className="text-sm text-muted-foreground">منتجات حلال معتمدة 100%</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            شاهد الجودة بنفسك
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            اطلب عينات مجانية واكتشف جودة منتجاتنا الاستثنائية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/rfq">اطلب عينات مجانية</Link>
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
