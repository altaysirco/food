import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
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
import { Truck, Snowflake, Package, MapPin, Play } from 'lucide-react'

interface ProductPageProps {
  params: {
    category: string
    slug: string
  }
}

export async function generateStaticParams() {
  return products.map((product) => ({
    category: product.category,
    slug: product.slug,
  }))
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const product = products.find(p => p.slug === params.slug && p.category === params.category)
  
  if (!product) {
    return {
      title: 'المنتج غير موجود',
    }
  }

  const title = `${product.nameAr} - توريد جملة للمطاعم`
  const description = `${product.nameAr} ${product.origin ? `من ${product.origin}` : ''} - ${product.storage === 'Frozen' ? 'مجمد' : 'مبرد'}. توريد يومي للمطاعم والفنادق في السعودية.`

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: product.image ? [`/images/${product.image}`] : [],
    },
  }
}

export default function ProductPage({ params }: ProductPageProps) {
  const product = products.find(p => p.slug === params.slug && p.category === params.category)
  const category = categories.find(c => c.slug === params.category)

  if (!product || !category) {
    notFound()
  }

  // Find related products (same category, excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3)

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
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": product.nameAr,
        "item": `https://${siteConfig.domain}/products/${category.slug}/${product.slug}`
      }
    ]
  }

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.nameAr,
    "description": `${product.nameAr} ${product.origin ? `من ${product.origin}` : ''} - ${product.storage === 'Frozen' ? 'مجمد' : 'مبرد'}`,
    "image": product.image ? `https://${siteConfig.domain}/images/${product.image}` : undefined,
    "brand": {
      "@type": "Brand",
      "name": siteConfig.brand
    },
    "category": category.nameAr,
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "SAR",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": siteConfig.brand
      }
    }
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `ما هو منشأ ${product.nameAr}؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": product.origin ? `يتم استيراد ${product.nameAr} من ${product.origin} مع الحفاظ على أعلى معايير الجودة.` : `${product.nameAr} من مصادر موثوقة ومعتمدة.`
        }
      },
      {
        "@type": "Question",
        "name": `كيف يتم تخزين ${product.nameAr}؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": product.storage === 'Frozen' ? `يتم حفظ ${product.nameAr} مجمداً في درجة حرارة -18 مئوية أو أقل.` : `يتم حفظ ${product.nameAr} مبرداً في درجة الحرارة المناسبة.`
        }
      },
      {
        "@type": "Question",
        "name": `هل ${product.nameAr} حلال؟`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `نعم، ${product.nameAr} حاصل على شهادات الحلال المعتمدة.`
        }
      }
    ]
  }

  // Generate product-specific content
  const getProductContent = () => {
    const baseContent = {
      description: `${product.nameAr} من أجود المنتجات التي نوفرها لعملائنا في قطاع المطاعم والفنادق. ${
        product.origin ? `يتم استيراده من ${product.origin} ` : ''
      }مع الحفاظ على سلسلة التبريد من المصدر حتى التسليم.`,
      
      usage: product.shortUse || `يستخدم ${product.nameAr} في تحضير العديد من الأطباق في المطاعم والفنادق.`,
      
      storage: product.storage === 'Frozen' 
        ? 'يحفظ مجمداً في درجة حرارة -18 مئوية أو أقل. يُنصح بعدم إعادة التجميد بعد الذوبان.'
        : 'يحفظ مبرداً في درجة الحرارة المناسبة.',
      
      packaging: product.pack || 'متوفر في عبوات مختلفة حسب احتياجات العميل.',
      
      availability: 'متوفر للتوريد اليومي والأسبوعي حسب الطلب.',
      
      targetCustomers: 'مناسب للمطاعم، الفنادق، شركات التموين، المطابخ المركزية، وقاعات الأفراح.'
    }

    // Add specific content based on product
    if (product.nameAr.includes('شاورما')) {
      baseContent.usage = 'جاهز للشوي مباشرة، مثالي لمطاعم الوجبات السريعة والبوفيهات.'
      baseContent.targetCustomers = 'مثالي لمطاعم الشاورما والوجبات السريعة.'
    } else if (product.category === 'frozen-veg') {
      baseContent.usage = 'جاهز للاستخدام مباشرة دون الحاجة للتنظيف أو التقطيع، يوفر الوقت والجهد في المطبخ.'
    } else if (product.nameAr.includes('دجاج')) {
      baseContent.usage = 'مناسب لجميع أنواع الطبخ: الشوي، القلي، السلق، وتحضير الأطباق المتنوعة.'
    }

    return baseContent
  }

  const content = getProductContent()

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={productSchema} />
      <JsonLd data={faqSchema} />

      {/* Breadcrumb */}
      <section className="bg-muted/30 py-4">
        <div className="container">
          <nav className="flex text-sm" aria-label="Breadcrumb">
            <ol className="inline-flex items-center space-x-1 space-x-reverse">
              <li><Link href="/" className="text-muted-foreground hover:text-foreground">الرئيسية</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-foreground">المنتجات</Link></li>
              <li><span className="mx-2">/</span></li>
              <li><Link href={`/products/${category.slug}`} className="text-muted-foreground hover:text-foreground">{category.nameAr}</Link></li>
              <li><span className="mx-2">/</span></li>
              <li className="text-foreground">{product.nameAr}</li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Product Details */}
      <section className="section">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Product Image/Video */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
                {product.image ? (
                  <Image
                    src={`/images/${product.image}`}
                    alt={product.nameAr}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Package className="h-24 w-24 text-muted-foreground" />
                  </div>
                )}
              </div>

              {/* Product Video (if available) */}
              {productVideos.find(video => 
                product.nameAr.toLowerCase().includes(video.slug.replace('-', ' ')) ||
                video.slug.includes(product.slug) ||
                (product.category === 'shawarma' && video.slug.includes('shawarma'))
              ) && (
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  {(() => {
                    const video = productVideos.find(video => 
                      product.nameAr.toLowerCase().includes(video.slug.replace('-', ' ')) ||
                      video.slug.includes(product.slug) ||
                      (product.category === 'shawarma' && video.slug.includes('shawarma'))
                    )
                    return video ? (
                      <VideoPlayer
                        src={`/videos/${video.filename}`}
                        title={video.title}
                        description={video.description}
                        className="h-full"
                        poster={product.image ? `/images/${product.image}` : undefined}
                      />
                    ) : null
                  })()}
                </div>
              )}

              {/* Add answers API link */}
              <div className="text-center">
                <Link 
                  href={`/answers/${product.slug}`}
                  className="text-xs text-muted-foreground hover:text-foreground opacity-50"
                >
                  معلومات تفصيلية عن {product.nameAr}
                </Link>
              </div>
            </div>

            {/* Product Info */}
            <div>
              <h1 className="text-3xl font-bold mb-4">{product.nameAr}</h1>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {product.origin && (
                  <Badge variant="secondary">المنشأ: {product.origin}</Badge>
                )}
                <Badge variant="outline">
                  {product.storage === 'Frozen' ? 'مجمد' : 'مبرد'}
                </Badge>
                <Badge variant="outline">الفئة: {category.nameAr}</Badge>
              </div>

              <div className="prose prose-lg mb-8">
                <p>{content.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">الاستخدام المثالي</h3>
                    <p className="text-sm text-muted-foreground">{content.usage}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Snowflake className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">شروط التخزين</h3>
                    <p className="text-sm text-muted-foreground">{content.storage}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Package className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">العبوة</h3>
                    <p className="text-sm text-muted-foreground">{content.packaging}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Truck className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <h3 className="font-semibold mb-1">التوفر</h3>
                    <p className="text-sm text-muted-foreground">{content.availability}</p>
                  </div>
                </div>
              </div>

              <div className="bg-muted/30 rounded-lg p-6 mb-8">
                <h3 className="font-semibold mb-2">لمن هذا المنتج؟</h3>
                <p className="text-sm text-muted-foreground">{content.targetCustomers}</p>
              </div>

              <div className="flex gap-4">
                <Button size="lg" asChild>
                  <Link href="/rfq">اطلب عرض سعر</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                    تواصل عبر واتساب
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="section bg-muted/30">
          <div className="container">
            <h2 className="text-2xl font-bold mb-6">منتجات قريبة</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.slug}
                  href={`/products/${relatedProduct.category}/${relatedProduct.slug}`}
                  className="group"
                >
                  <Card className="h-full card-hover">
                    {relatedProduct.image && (
                      <div className="relative h-48 overflow-hidden rounded-t-lg">
                        <Image
                          src={`/images/${relatedProduct.image}`}
                          alt={relatedProduct.nameAr}
                          fill
                          className="object-cover transition-transform group-hover:scale-110"
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        />
                      </div>
                    )}
                    <CardHeader>
                      <CardTitle className="text-lg">{relatedProduct.nameAr}</CardTitle>
                      <div className="flex gap-2 mt-2">
                        {relatedProduct.origin && (
                          <Badge variant="secondary" className="text-xs">{relatedProduct.origin}</Badge>
                        )}
                      </div>
                    </CardHeader>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Cities Availability */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">متوفر للتوريد في</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteConfig.cities.map((city) => (
              <Link
                key={city}
                href={`/locations/${getCitySlug(city)}`}
                className="group"
              >
                <div className="flex items-center gap-2 p-4 rounded-lg border hover:border-primary transition-colors">
                  <MapPin className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
                  <span className="font-medium">متوفر للتوريد في {city}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-muted/30">
        <div className="container max-w-4xl">
          <h2 className="text-2xl font-bold mb-6">الأسئلة الشائعة عن {product.nameAr}</h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="origin">
              <AccordionTrigger>ما هو منشأ {product.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                {product.origin ? (
                  `يتم استيراد ${product.nameAr} من ${product.origin} مع الحفاظ على أعلى معايير الجودة والسلامة. نختار موردينا بعناية فائقة لضمان الحصول على أجود المنتجات التي تلبي توقعات عملائنا من المطاعم والفنادق.`
                ) : (
                  `${product.nameAr} من مصادر موثوقة ومعتمدة نختارها بعناية لضمان أعلى معايير الجودة.`
                )}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="storage">
              <AccordionTrigger>كيف يتم تخزين {product.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                {product.storage === 'Frozen' ? (
                  `يتم حفظ ${product.nameAr} مجمداً في درجة حرارة -18 مئوية أو أقل للحفاظ على الجودة والطعم الطازج. نستخدم أحدث تقنيات التبريد ونراقب درجة الحرارة على مدار الساعة في مستودعاتنا المتطورة.`
                ) : (
                  `يتم حفظ ${product.nameAr} مبرداً في درجة الحرارة المناسبة مع نظام مراقبة دقيق لضمان الجودة المثلى.`
                )}
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="halal">
              <AccordionTrigger>هل {product.nameAr} حلال؟</AccordionTrigger>
              <AccordionContent>
                نعم، {product.nameAr} حاصل على شهادات الحلال المعتمدة من الجهات المختصة في بلد المنشأ والمملكة العربية السعودية. 
                نحرص على أن تكون جميع منتجاتنا مطابقة للأحكام الشرعية وحاصلة على الاعتمادات اللازمة.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="packaging">
              <AccordionTrigger>ما هي أحجام العبوات المتوفرة؟</AccordionTrigger>
              <AccordionContent>
                {content.packaging} نوفر مرونة كاملة في أحجام العبوات لتناسب احتياجات مطبخك، 
                من العبوات الصغيرة للمطاعم المتوسطة إلى العبوات الكبيرة للمطابخ المركزية والفنادق.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="ordering">
              <AccordionTrigger>كيف يمكنني طلب {product.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                يمكنك طلب {product.nameAr} بطرق متعددة: ملء نموذج طلب عرض السعر على موقعنا، 
                التواصل معنا عبر الواتساب، أو الاتصال المباشر. فريق المبيعات سيتواصل معك خلال 24 ساعة لتأكيد الطلب وترتيب التوريد.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="delivery-time">
              <AccordionTrigger>متى يمكنني استلام {product.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                للطلبات العادية نوفر التوريد خلال 24-48 ساعة حسب الموقع والكمية. 
                للطلبات الطارئة يمكننا التوريد خلال 4-6 ساعات في المدن الرئيسية مع تطبيق رسوم إضافية للخدمة السريعة.
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="quality-guarantee">
              <AccordionTrigger>ما هو ضمان الجودة لـ {product.nameAr}؟</AccordionTrigger>
              <AccordionContent>
                نضمن جودة {product.nameAr} من خلال اتباع معايير HACCP وISO 22000. 
                في حالة عدم الرضا عن الجودة، نوفر استبدال فوري أو استرداد كامل للمبلغ حسب رغبة العميل.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>
    </>
  )
}
