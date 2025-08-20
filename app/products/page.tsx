import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'

export const metadata: Metadata = {
  title: 'جميع المنتجات - لحوم ودواجن وخضروات مجمدة',
  description: 'تصفح مجموعتنا الكاملة من اللحوم والدواجن المجمدة والخضروات المجمدة ومستلزمات المطابخ للمطاعم والفنادق.',
  openGraph: {
    title: 'جميع المنتجات - لحوم ودواجن وخضروات مجمدة',
    description: 'تصفح مجموعتنا الكاملة من اللحوم والدواجن المجمدة والخضروات المجمدة ومستلزمات المطابخ للمطاعم والفنادق.',
  },
}

export default function ProductsPage() {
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
      }
    ]
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container">
          <h1 className="text-4xl font-bold mb-4">جميع المنتجات</h1>
          <p className="text-lg text-muted-foreground max-w-3xl">
            نوفر مجموعة واسعة من المنتجات الغذائية المجمدة عالية الجودة من أفضل المصادر العالمية. 
            جميع منتجاتنا حلال ومعتمدة وتخضع لأعلى معايير سلامة الغذاء.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">تصفح حسب الفئة</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-16">
            {categories.map((category) => {
              const categoryProducts = products.filter(p => p.category === category.slug)
              return (
                <Link
                  key={category.slug}
                  href={`/products/${category.slug}`}
                  className="group"
                >
                  <Card className="h-full card-hover">
                    <div className="relative h-56 overflow-hidden rounded-t-lg">
                      <Image
                        src={`/images/${category.image}`}
                        alt={category.nameAr}
                        fill
                        className="object-cover transition-transform group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                      <div className="absolute bottom-4 right-4 text-white">
                        <h3 className="text-2xl font-bold">{category.nameAr}</h3>
                        <p className="text-sm opacity-90">{categoryProducts.length} منتج</p>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-muted-foreground">{category.descriptionAr}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>

          {/* Why Choose Our Products */}
          {/* Raw Material Showcase */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/raw-whole-chicken-wooden-plate-vegetables.webp"
                alt="دجاج كامل نيء مع خضروات"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">دجاج طازج</h3>
                <p className="text-sm opacity-90">مع خضروات طازجة</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/raw-meat.webp"
                alt="لحوم نيئة عالية الجودة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">لحوم طازجة</h3>
                <p className="text-sm opacity-90">قطع مختارة بعناية</p>
              </div>
            </div>

            <div className="relative h-64 overflow-hidden rounded-lg">
              <Image
                src="/images/chicken-liver.webp"
                alt="كبدة دجاج"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 right-4 text-white">
                <h3 className="font-semibold">كبدة طازجة</h3>
                <p className="text-sm opacity-90">غنية بالفيتامينات</p>
              </div>
            </div>
          </div>

          <div className="bg-muted/30 rounded-lg p-8 md:p-12">
            <h2 className="text-2xl font-bold mb-6">لماذا تختار منتجاتنا؟</h2>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <div className="text-center">
                <div className="text-4xl mb-2">🌍</div>
                <h3 className="font-semibold mb-2">جودة عالمية</h3>
                <p className="text-sm text-muted-foreground">
                  نستورد من أفضل المصادر في البرازيل والهند وروسيا مع الحفاظ على أعلى معايير الجودة.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">❄️</div>
                <h3 className="font-semibold mb-2">سلسلة تبريد متكاملة</h3>
                <p className="text-sm text-muted-foreground">
                  نضمن الحفاظ على درجة الحرارة المناسبة من المصدر حتى التسليم.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🏅</div>
                <h3 className="font-semibold mb-2">شهادات معتمدة</h3>
                <p className="text-sm text-muted-foreground">
                  جميع منتجاتنا حاصلة على شهادات الحلال وشهادات الجودة العالمية.
                </p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🚚</div>
                <h3 className="font-semibold mb-2">توريد منتظم</h3>
                <p className="text-sm text-muted-foreground">
                  نوفر خدمة توريد يومية وأسبوعية حسب احتياجات عملائنا.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Premium Products Showcase */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold mb-8">منتجات مميزة عالية الجودة</h2>
          
          <div className="grid gap-8 lg:grid-cols-2 mb-12">
            {/* Premium Meat Selection */}
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <Image
                  src="/images/frozen-meat-suppliers-premium-quality-halal.webp"
                  alt="لحوم مميزة عالية الجودة حلال"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">لحوم مميزة حلال</h3>
                  <p className="text-sm opacity-90">أجود اللحوم من أفضل المصادر العالمية</p>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground">
                  تشكيلة مختارة من أجود اللحوم الحلال من البرازيل والهند، معتمدة من أفضل المورّدين العالميين 
                  مع شهادات الجودة والحلال. مناسبة للمطاعم الفاخرة والفنادق الراقية.
                </p>
              </CardContent>
            </Card>

            {/* Premium Chicken Products */}
            <Card className="overflow-hidden">
              <div className="relative h-64">
                <Image
                  src="/images/frozen-meat-suppliers-premium-chicken.webp"
                  alt="دجاج مميز عالي الجودة"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-6 right-6 text-white">
                  <h3 className="text-2xl font-bold mb-2">دواجن مميزة</h3>
                  <p className="text-sm opacity-90">دجاج طازج مجمد من أفضل المزارع</p>
                </div>
              </div>
              <CardContent className="p-6">
                <p className="text-muted-foreground">
                  دجاج طازج مجمد من مزارع مختارة، متوفر بأحجام مختلفة ليناسب جميع أنواع الأطباق. 
                  من الدجاج الكامل إلى الصدور المنزوعة العظم والجلد.
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Product Varieties Gallery */}
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <div className="relative h-48 overflow-hidden rounded-lg">
              <Image
                src="/images/assorted-frozen-beef-cuts-wholesale.webp"
                alt="تشكيلة لحوم بقري مجمدة - جملة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                تشكيلة لحوم بقري
              </div>
            </div>

            <div className="relative h-48 overflow-hidden rounded-lg">
              <Image
                src="/images/frozen-lamb-cuts-assortment.webp"
                alt="تشكيلة لحوم خروف مقطعة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                تشكيلة لحوم خروف
              </div>
            </div>

            <div className="relative h-48 overflow-hidden rounded-lg">
              <Image
                src="/images/frozen-chicken-breast-fillets.webp"
                alt="صدور دجاج مجمدة"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                صدور دجاج
              </div>
            </div>

            <div className="relative h-48 overflow-hidden rounded-lg">
              <Image
                src="/images/frozen-french-fries-foodservice.webp"
                alt="بطاطس مجمدة للمطاعم"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-2 right-2 text-white text-sm font-medium">
                بطاطس مجمدة
              </div>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-8 mt-16">جميع المنتجات المتوفرة</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => {
              const category = categories.find(c => c.slug === product.category)
              return (
                <Link
                  key={product.slug}
                  href={`/products/${product.category}/${product.slug}`}
                  className="group"
                >
                  <Card className="h-full card-hover">
                    <CardHeader>
                      <CardTitle className="text-lg">{product.nameAr}</CardTitle>
                      <CardDescription className="flex items-center gap-2">
                        <span>{category?.nameAr}</span>
                        {product.origin && (
                          <Badge variant="secondary" className="text-xs">{product.origin}</Badge>
                        )}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Specialty Ingredients Showcase */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">مكونات مميزة للمطابخ الاحترافية</h2>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/sesame-tahini-jar-premium.webp"
                  alt="طحينة السمسم المميزة"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">طحينة السمسم المميزة</CardTitle>
                <CardDescription>طحينة عالية الجودة للحمص والمأكولات الشامية</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/vegetable-oil-foodservice.webp"
                  alt="زيت نباتي للمطاعم"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">زيت نباتي عالي الجودة</CardTitle>
                <CardDescription>مناسب لجميع أنواع الطبخ والقلي</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/frozen-ostrich-fillet.webp"
                  alt="فيليه نعام مجمد"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">فيليه النعام</CardTitle>
                <CardDescription>لحم نعام قليل الدهون وعالي البروتين</CardDescription>
              </CardHeader>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/frozen-liver.webp"
                  alt="كبدة مجمدة"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>
              <CardHeader>
                <CardTitle className="text-lg">كبدة مجمدة متنوعة</CardTitle>
                <CardDescription>كبدة بقري وخروف عالية الجودة</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Storage and Handling Tips */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">نصائح التخزين والتعامل</h2>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                  <Image
                    src="/images/frozen-block-meat-storage.webp"
                    alt="كتلة لحم مجمدة للتخزين"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">التخزين الصحيح للحوم المجمدة</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• احفظ في درجة -18°م أو أقل</li>
                    <li>• تجنب تذويب وإعادة التجميد</li>
                    <li>• استخدم نظام FIFO (الأول يدخل الأول يخرج)</li>
                    <li>• احتفظ بتواريخ الصلاحية واضحة</li>
                  </ul>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-20 h-20 rounded-lg overflow-hidden">
                  <Image
                    src="/images/food-safety.webp"
                    alt="سلامة الغذاء"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">معايير سلامة الغذاء</h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• افحص درجة حرارة التسليم</li>
                    <li>• تحقق من سلامة التعبئة</li>
                    <li>• اتبع إرشادات التخزين</li>
                    <li>• احرص على النظافة الشخصية</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <div className="container max-w-4xl">
          <h2 className="text-3xl font-bold mb-8 text-center">الأسئلة الشائعة عن منتجاتنا</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">هل جميع المنتجات حلال؟</h3>
              <p className="text-muted-foreground">
                نعم، جميع منتجاتنا حاصلة على شهادات الحلال المعتمدة من الجهات المختصة.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">ما هي مدة صلاحية المنتجات المجمدة؟</h3>
              <p className="text-muted-foreground">
                تختلف مدة الصلاحية حسب نوع المنتج، ولكن عموماً تتراوح بين 12-24 شهر عند الحفظ في درجة -18 مئوية.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">هل توفرون عينات للتجربة؟</h3>
              <p className="text-muted-foreground">
                نعم، نوفر عينات لعملائنا من المطاعم والفنادق للتأكد من جودة المنتجات قبل الطلب بكميات كبيرة.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">ما هي الحد الأدنى للطلب؟</h3>
              <p className="text-muted-foreground">
                نوفر مرونة في الكميات حسب احتياجات العميل، يمكنك التواصل معنا لمعرفة التفاصيل.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
