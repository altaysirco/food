import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { productVideos } from '@/data/videos'
import { getCitySlug } from '@/lib/city-helpers'
import JsonLd from '@/components/shared/json-ld'
import VideoPlayer from '@/components/shared/video-player'
import { siteConfig } from '@/config/site'

interface CategoryPageProps {
  params: {
    category: string
  }
}

export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }))
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const category = categories.find(c => c.slug === params.category)
  
  if (!category) {
    return {
      title: 'الفئة غير موجودة',
    }
  }

  const title = `${category.nameAr} - توريد للمطاعم والمنشآت`
  const description = `توريد ${category.nameAr} عالية الجودة للمطاعم والفنادق في السعودية. ${category.descriptionAr}`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
    },
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  const category = categories.find(c => c.slug === params.category)
  const categoryProducts = products.filter(p => p.category === params.category)

  if (!category || categoryProducts.length === 0) {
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
        "name": "المنتجات",
        "item": `https://${siteConfig.domain}/products`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": category.nameAr,
        "item": `https://${siteConfig.domain}/products/${category.slug}`
      }
    ]
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `ما هي أنواع ${category.nameAr} المتوفرة؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `نوفر ${categoryProducts.length} نوع من ${category.nameAr} من مصادر موثوقة مثل البرازيل والهند وروسيا.`
        }
      },
      {
        "@type": "Question",
        "name": `كيف يتم حفظ ${category.nameAr}؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "يتم حفظ جميع منتجاتنا في درجة حرارة -18 مئوية أو أقل لضمان الجودة والسلامة."
        }
      },
      {
        "@type": "Question",
        "name": `هل ${category.nameAr} حلال؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "نعم، جميع منتجاتنا حاصلة على شهادات الحلال المعتمدة."
        }
      }
    ]
  }

  // Generate category-specific content
  const getCategoryContent = () => {
    switch (params.category) {
      case 'meat':
        return {
          intro: 'نوفر أجود أنواع اللحوم المجمدة من البرازيل والهند، مقطعة ومجهزة حسب احتياجات المطاعم والفنادق. جميع اللحوم حلال ومذبوحة على الطريقة الإسلامية.',
          features: [
            'لحوم برازيلية عالية الجودة',
            'تقطيع احترافي حسب الطلب',
            'شهادات حلال معتمدة',
            'تعبئة محكمة للحفاظ على الجودة',
            'مناسبة للمشاوي والطبخ'
          ],
          uses: 'تستخدم لحومنا المجمدة في تحضير الأطباق الرئيسية، المشاوي، الكباب، البرجر، والعديد من الأطباق الشرقية والغربية.'
        }
      case 'poultry':
        return {
          intro: 'دواجن طازجة مجمدة من أفضل المزارع المحلية والعالمية. نوفر دجاج كامل وصدور دجاج بأوزان وأحجام مختلفة.',
          features: [
            'دجاج طازج مجمد فوراً',
            'أوزان متنوعة حسب الطلب',
            'صدور دجاج منزوعة العظم والجلد',
            'معايير صحية عالية',
            'مناسب لجميع أنواع الطبخ'
          ],
          uses: 'مثالية لتحضير أطباق الدجاج المشوي، المقلي، الشاورما، والأطباق الآسيوية والعربية المختلفة.'
        }
      case 'frozen-veg':
        return {
          intro: 'خضروات طازجة مجمدة في ذروة نضجها للحفاظ على القيمة الغذائية والطعم. جاهزة للاستخدام الفوري دون الحاجة للتنظيف أو التقطيع.',
          features: [
            'خضروات طازجة مجمدة فوراً',
            'محتفظة بالقيمة الغذائية',
            'جاهزة للاستخدام مباشرة',
            'توفير في الوقت والجهد',
            'عبوات متنوعة الأحجام'
          ],
          uses: 'مثالية للمطابخ المركزية، تحضير الأطباق الجانبية، الشوربات، والأطباق المتنوعة.'
        }
      case 'shawarma':
        return {
          intro: 'شاورما جاهزة للتحضير من أفضل الماركات المحلية والعالمية. لحم ودجاج متبل بخلطات مميزة.',
          features: [
            'شاورما جاهزة للشوي',
            'خلطات توابل مميزة',
            'لحم ودجاج عالي الجودة',
            'سهولة وسرعة التحضير',
            'طعم موحد ومضمون'
          ],
          uses: 'مثالية لمطاعم الوجبات السريعة، البوفيهات، وخدمات التوصيل.'
        }
      case 'kitchen':
        return {
          intro: 'مستلزمات أساسية للمطابخ التجارية من زيوت وطحينة وغيرها من المواد الضرورية.',
          features: [
            'منتجات عالية الجودة',
            'عبوات تجارية كبيرة',
            'أسعار تنافسية',
            'توفر مستمر',
            'ماركات موثوقة'
          ],
          uses: 'ضرورية لجميع المطابخ التجارية والمطاعم والفنادق.'
        }
      default:
        return {
          intro: category.descriptionAr || '',
          features: [],
          uses: ''
        }
    }
  }

  const content = getCategoryContent()

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <nav className="flex mb-4 text-sm" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 space-x-reverse">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">الرئيسية</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-foreground">المنتجات</Link></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-foreground">{category.nameAr}</li>
            </ol>
          </nav>
          <h1 className="text-4xl font-bold mb-4">{category.nameAr} – توريد للمطاعم والمنشآت</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            {content.intro}
          </p>
        </div>
      </section>

      {/* Category Videos (if available) */}
      {productVideos.some(video => 
        categoryProducts.some(product => 
          product.nameAr.toLowerCase().includes(video.slug.replace('-', ' ')) ||
          video.slug.includes(params.category)
        )
      ) && (
        <section className="section bg-muted/30">
          <div className="container">
            <h2 className="text-2xl font-bold mb-6">شاهد منتجات {category.nameAr}</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {productVideos
                .filter(video => 
                  categoryProducts.some(product => 
                    product.nameAr.toLowerCase().includes(video.slug.replace('-', ' ')) ||
                    video.slug.includes(params.category)
                  )
                )
                .map(video => (
                  <VideoPlayer
                    key={video.slug}
                    src={`/videos/${video.filename}`}
                    title={video.title}
                    description={video.description}
                    className="h-64"
                  />
                ))
              }
            </div>
          </div>
        </section>
      )}

      {/* Products Grid */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">جميع منتجات {category.nameAr}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {categoryProducts.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.category}/${product.slug}`}
                className="group"
              >
                <Card className="h-full card-hover">
                  {product.image && (
                    <div className="relative h-48 overflow-hidden rounded-t-lg">
                      <Image
                        src={`/images/${product.image}`}
                        alt={product.nameAr}
                        fill
                        className="object-cover transition-transform group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-lg">{product.nameAr}</CardTitle>
                    <div className="flex gap-2 mt-2">
                      {product.origin && (
                        <Badge variant="secondary" className="text-xs">{product.origin}</Badge>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {product.storage === 'Frozen' ? 'مجمد' : 'مبرد'}
                      </Badge>
                    </div>
                    {product.shortUse && (
                      <CardDescription className="mt-2">{product.shortUse}</CardDescription>
                    )}
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>

          {/* Add answers API link */}
          <div className="mt-8 text-center">
            <Link 
              href={`/answers/${category.slug}`}
              className="text-xs text-muted-foreground hover:text-foreground opacity-50"
            >
              معلومات مفصلة عن {category.nameAr}
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      {content.features.length > 0 && (
        <section className="section bg-muted/30">
          <div className="container">
            <h2 className="text-2xl font-bold mb-6">لماذا {category.nameAr} من {siteConfig.brand}؟</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {content.features.map((feature, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    ✓
                  </div>
                  <p className="text-sm">{feature}</p>
                </div>
              ))}
            </div>
            {content.uses && (
              <div className="mt-8 p-6 bg-background rounded-lg">
                <h3 className="font-semibold mb-2">الاستخدامات الشائعة:</h3>
                <p className="text-muted-foreground">{content.uses}</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Categories */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">فئات أخرى قد تهمك</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {categories
              .filter(c => c.slug !== params.category)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/products/${cat.slug}`}
                  className="group"
                >
                  <Card className="h-full card-hover">
                    <CardHeader>
                      <CardTitle className="text-lg">{cat.nameAr}</CardTitle>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Cities CTA */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-2xl font-bold mb-4">متوفر للتوريد في جميع مدن المملكة</h2>
          <div className="flex flex-wrap justify-center gap-2 mb-6">
            {siteConfig.cities.slice(0, 6).map((city) => (
              <Link
                key={city}
                href={`/locations/${getCitySlug(city)}`}
                className="text-primary-foreground/80 hover:text-primary-foreground underline"
              >
                {city}
              </Link>
            ))}
          </div>
          <Link href="/rfq">
            <Badge variant="secondary" className="text-base px-6 py-2">
              اطلب عرض سعر الآن
            </Badge>
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">الأسئلة الشائعة عن {category.nameAr}</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="types">
              <AccordionTrigger>ما هي أنواع {category.nameAr} المتوفرة؟</AccordionTrigger>
              <AccordionContent>
                نوفر {categoryProducts.length} نوع من {category.nameAr} من مصادر موثوقة مثل البرازيل والهند وروسيا. 
                يتم اختيار كل منتج بعناية فائقة لضمان أعلى معايير الجودة والطعم المميز الذي يناسب الأطباق المختلفة.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="storage">
              <AccordionTrigger>كيف يتم حفظ {category.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                يتم حفظ جميع منتجاتنا في درجة حرارة -18 مئوية أو أقل لضمان الجودة والسلامة. 
                نستخدم أحدث تقنيات التبريد ونراقب درجة الحرارة على مدار الساعة في جميع مراحل التخزين والنقل.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="halal">
              <AccordionTrigger>هل {category.nameAr} حلال؟</AccordionTrigger>
              <AccordionContent>
                نعم، جميع منتجاتنا حاصلة على شهادات الحلال المعتمدة من الجهات المختصة في بلد المنشأ والمملكة العربية السعودية. 
                نحرص على أن تكون جميع اللحوم مذبوحة على الطريقة الإسلامية الصحيحة.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="delivery">
              <AccordionTrigger>ما هي مدة التوريد؟</AccordionTrigger>
              <AccordionContent>
                نوفر خدمة توريد يومية وأسبوعية حسب الاتفاق، مع إمكانية التوريد الطارئ خلال 24 ساعة. 
                لدينا مرونة كاملة في تلبية احتياجاتكم العاجلة والمخططة مسبقاً.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="quantities">
              <AccordionTrigger>هل يمكن طلب كميات صغيرة؟</AccordionTrigger>
              <AccordionContent>
                نوفر مرونة في الكميات لتناسب احتياجات جميع العملاء من المطاعم الصغيرة والكبيرة. 
                لا يوجد حد أدنى ثابت للطلب، ونسعى لخدمة جميع أحجام الأعمال بنفس الجودة والاهتمام.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="quality">
              <AccordionTrigger>كيف تضمنون جودة {category.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                نتبع نظام إدارة الجودة ISO 22000 ونظام HACCP لضمان سلامة الغذاء. 
                يتم فحص جميع المنتجات عند الاستلام والتخزين والتوزيع، مع توثيق كامل لسلسلة التبريد.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="customization">
              <AccordionTrigger>هل يمكن تخصيص المنتجات حسب احتياجاتي؟</AccordionTrigger>
              <AccordionContent>
                نعم، نوفر خدمات التقطيع والتجهيز حسب المواصفات المطلوبة. 
                يمكننا تقطيع اللحوم بأحجام محددة، تجهيز عبوات خاصة، وحتى خلط التوابل حسب وصفاتكم الخاصة.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  )
}
