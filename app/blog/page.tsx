import { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import Image from 'next/image'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'
import { Calendar, User, ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'المدونة - نصائح ومعلومات في عالم الطعام والتوريد',
  description: 'اقرأ أحدث المقالات والنصائح حول توريد المواد الغذائية، سلامة الغذاء، وأفضل الممارسات في المطاعم والفنادق.',
  openGraph: {
    title: 'المدونة - نصائح ومعلومات في عالم الطعام والتوريد',
    description: 'اقرأ أحدث المقالات والنصائح حول توريد المواد الغذائية، سلامة الغذاء، وأفضل الممارسات في المطاعم والفنادق.',
  },
}

export default function BlogPage() {
  // Comprehensive blog posts
  const blogPosts = [
    {
      id: 1,
      title: 'أفضل الممارسات في حفظ اللحوم المجمدة',
      excerpt: 'تعرف على الطرق الصحيحة لحفظ اللحوم المجمدة للحفاظ على جودتها وسلامتها لأطول فترة ممكنة. نصائح عملية من خبرائنا في التبريد.',
      category: 'سلامة الغذاء',
      author: 'فريق فودز سبلاي',
      date: '15 يناير 2024',
      readTime: '5 دقائق',
      image: '/images/frozen-meat-perfect.webp'
    },
    {
      id: 2,
      title: 'كيفية اختيار المورد المناسب للمطعم',
      excerpt: 'دليل شامل لمساعدة أصحاب المطاعم في اختيار أفضل مورد للمواد الغذائية يضمن الجودة والاستمرارية وأفضل الأسعار.',
      category: 'إدارة المطاعم',
      author: 'خبير التوريد',
      date: '10 يناير 2024',
      readTime: '7 دقائق',
      image: '/images/restaurant-food-supply.webp'
    },
    {
      id: 3,
      title: 'أهمية سلسلة التبريد في توريد المواد الغذائية',
      excerpt: 'لماذا تُعتبر سلسلة التبريد المتكاملة حجر الأساس في توريد المواد الغذائية المجمدة بجودة عالية ومواصفات عالمية.',
      category: 'اللوجستيات',
      author: 'مهندس التبريد',
      date: '5 يناير 2024',
      readTime: '6 دقائق',
      image: '/images/cold-chain-logistics-and-solutions.webp'
    },
    {
      id: 4,
      title: 'فوائد الخضروات المجمدة للمطابخ التجارية',
      excerpt: 'اكتشف كيف يمكن للخضروات المجمدة أن توفر الوقت والتكلفة مع الحفاظ على القيمة الغذائية والطعم الطازج.',
      category: 'التغذية',
      author: 'أخصائي تغذية',
      date: '30 ديسمبر 2023',
      readTime: '4 دقائق',
      image: '/images/frozen-green-peas-premium.webp'
    },
    {
      id: 5,
      title: 'معايير الجودة في اختيار اللحوم للمطاعم',
      excerpt: 'معايير مهمة يجب مراعاتها عند اختيار اللحوم للمطاعم لضمان تقديم أفضل الأطباق للعملاء وضمان رضاهم.',
      category: 'الجودة',
      author: 'خبير اللحوم',
      date: '25 ديسمبر 2023',
      readTime: '8 دقائق',
      image: '/images/quality-inspection.webp'
    },
    {
      id: 6,
      title: 'التخطيط للمخزون في المطاعم',
      excerpt: 'استراتيجيات فعالة لإدارة مخزون المواد الغذائية في المطاعم وتجنب الهدر والنفاد مع تحسين التدفق النقدي.',
      category: 'إدارة المخزون',
      author: 'مدير عمليات',
      date: '20 ديسمبر 2023',
      readTime: '6 دقائق',
      image: '/images/cold-storage-warehouse.webp'
    },
    {
      id: 7,
      title: 'نصائح تحضير الشاورما المثالية',
      excerpt: 'أسرار تحضير الشاورما اللذيذة من اختيار اللحم المناسب إلى طرق التتبيل والشوي الاحترافية.',
      category: 'الطبخ',
      author: 'شيف محترف',
      date: '18 ديسمبر 2023',
      readTime: '5 دقائق',
      image: '/images/slicing-shawarma-for-serving.webp'
    },
    {
      id: 8,
      title: 'إدارة سلسلة التوريد في المطابخ المركزية',
      excerpt: 'كيفية تنظيم وإدارة سلسلة التوريد للمطابخ المركزية الكبيرة مع ضمان الجودة والكفاءة.',
      category: 'العمليات',
      author: 'مدير سلسلة التوريد',
      date: '15 ديسمبر 2023',
      readTime: '9 دقائق',
      image: '/images/foodservice-wholesale-supply-central-kitchens.webp'
    },
    {
      id: 9,
      title: 'فوائد زيوت الطبخ المتخصصة للمطاعم',
      excerpt: 'دليل شامل لأنواع زيوت الطبخ المختلفة ومتى تستخدم كل نوع للحصول على أفضل النتائج.',
      category: 'مستلزمات المطبخ',
      author: 'خبير زيوت الطبخ',
      date: '12 ديسمبر 2023',
      readTime: '4 دقائق',
      image: '/images/vegetable-frying-oil-foodservice-types.webp'
    },
    {
      id: 10,
      title: 'تطوير قائمة الطعام باستخدام المنتجات المجمدة',
      excerpt: 'كيفية تطوير قائمة طعام متنوعة وجذابة باستخدام المنتجات المجمدة عالية الجودة.',
      category: 'قوائم الطعام',
      author: 'استشاري قوائم الطعام',
      date: '10 ديسمبر 2023',
      readTime: '7 دقائق',
      image: '/images/colorful-grocery-cart-fresh-produce.webp'
    },
    {
      id: 11,
      title: 'أساسيات التعامل مع اللحوم الحلال',
      excerpt: 'معايير وأساسيات التعامل مع اللحوم الحلال في المطاعم مع ضمان الامتثال للأحكام الشرعية.',
      category: 'الحلال',
      author: 'خبير الحلال',
      date: '8 ديسمبر 2023',
      readTime: '6 دقائق',
      image: '/images/halal-food-safety.webp'
    },
    {
      id: 12,
      title: 'تقنيات الطبخ الحديثة للمطابخ التجارية',
      excerpt: 'أحدث تقنيات الطبخ والتحضير المناسبة للمطابخ التجارية لتحسين الكفاءة والجودة.',
      category: 'التقنيات',
      author: 'مهندس مطابخ',
      date: '5 ديسمبر 2023',
      readTime: '8 دقائق',
      image: '/images/chicken-food-white-background-vegetable.webp'
    }
  ]

  const categories = [
    'الكل',
    'سلامة الغذاء',
    'إدارة المطاعم',
    'اللوجستيات',
    'التغذية',
    'الجودة',
    'إدارة المخزون',
    'الطبخ',
    'العمليات',
    'مستلزمات المطبخ',
    'قوائم الطعام',
    'الحلال',
    'التقنيات'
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
        "name": "المدونة",
        "item": `https://${siteConfig.domain}/blog`
      }
    ]
  }

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": `مدونة ${siteConfig.brand}`,
    "description": "نصائح ومعلومات في عالم توريد المواد الغذائية",
    "url": `https://${siteConfig.domain}/blog`,
    "publisher": {
      "@type": "Organization",
      "name": siteConfig.brand
    }
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container text-center">
          <h1 className="text-4xl font-bold mb-4">المدونة</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            اقرأ أحدث المقالات والنصائح حول توريد المواد الغذائية، سلامة الغذاء، 
            وأفضل الممارسات في المطاعم والفنادق من خبرائنا المختصين.
          </p>
        </div>
      </section>

      {/* Categories Filter */}
      <section className="section border-b">
        <div className="container">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === 'الكل' ? 'default' : 'outline'}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Post */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold mb-6">المقال المميز</h2>
          <Card className="overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="relative h-64 md:h-auto">
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${blogPosts[0].image})` }}
                />
              </div>
              <div className="p-8">
                <Badge variant="secondary" className="mb-4">
                  {blogPosts[0].category}
                </Badge>
                <h3 className="text-2xl font-bold mb-4">{blogPosts[0].title}</h3>
                <p className="text-muted-foreground mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <div className="flex items-center gap-1">
                    <User className="h-4 w-4" />
                    {blogPosts[0].author}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {blogPosts[0].date}
                  </div>
                  <span>{blogPosts[0].readTime}</span>
                </div>
                <Button>
                  اقرأ المزيد
                  <ArrowRight className="h-4 w-4 mr-2" />
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold mb-8">أحدث المقالات</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {blogPosts.slice(1).map((post) => (
              <Card key={post.id} className="overflow-hidden card-hover">
                <div 
                  className="h-48 bg-cover bg-center"
                  style={{ backgroundImage: `url(${post.image})` }}
                />
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                    <span className="text-sm text-muted-foreground">{post.readTime}</span>
                  </div>
                  <CardTitle className="text-lg line-clamp-2">{post.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {post.date}
                    </div>
                    <Button size="sm" variant="ghost">
                      اقرأ المزيد
                      <ArrowRight className="h-4 w-4 mr-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            اشترك في نشرتنا الإخبارية
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            احصل على آخر النصائح والمقالات المفيدة في عالم توريد المواد الغذائية
          </p>
          <div className="max-w-md mx-auto">
            <p className="text-primary-foreground/80">
              قريباً... سنطلق خدمة النشرة الإخبارية
            </p>
          </div>
        </div>
      </section>

      {/* Recipe and Cooking Tips Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-8">نصائح الطبخ والتحضير</h2>
          <p className="text-center text-muted-foreground mb-8">
            استفد من خبرة الشيفات المحترفين في تحضير أطباق مميزة باستخدام منتجاتنا
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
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
                  <p className="text-sm opacity-90">وصفة مميزة للدجاج المحمر</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  تعلم كيفية تحضير دجاج محمر لذيذ باستخدام دجاجنا المجمد عالي الجودة
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/slow-cooker-beef-riblets.webp"
                  alt="ريش لحم في الطباخ البطيء"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">ريش اللحم البطيئة</h3>
                  <p className="text-sm opacity-90">طبخ بطيء لطعم مميز</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  وصفة ريش اللحم المطبوخة ببطء للحصول على طعم غني ولحم طري
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/grill-frozen-steak.webp"
                  alt="شوي الستيك المجمد"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">شوي الستيك المجمد</h3>
                  <p className="text-sm opacity-90">تقنيات الشوي المثالية</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  طرق احترافية لشوي الستيك المجمد للحصول على أفضل النتائج
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/cook-frozen-peas.webp"
                  alt="طبخ البازلاء المجمدة"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">طبخ البازلاء المجمدة</h3>
                  <p className="text-sm opacity-90">حفظ القيمة الغذائية</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  أفضل طرق طبخ البازلاء المجمدة للحفاظ على العناصر الغذائية
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/parmesan-crusted-chicken-recipe.webp"
                  alt="وصفة دجاج بالبارميزان"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">دجاج بارميزان مقرمش</h3>
                  <p className="text-sm opacity-90">وصفة راقية للمطاعم</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  وصفة دجاج بالبارميزان المقرمش - طبق راقي لقائمة مطعمك
                </p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden card-hover">
              <div className="relative h-48">
                <Image
                  src="/images/smoke-whole-lamb.webp"
                  alt="تدخين الخروف الكامل"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 right-4 text-white">
                  <h3 className="font-semibold">تدخين الخروف الكامل</h3>
                  <p className="text-sm opacity-90">تقنيات التدخين الاحترافية</p>
                </div>
              </div>
              <CardContent className="p-4">
                <p className="text-sm text-muted-foreground">
                  دليل شامل لتدخين الخروف الكامل للمناسبات الخاصة والبوفيهات
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Food Safety and Storage Tips */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-8">نصائح السلامة والتخزين</h2>
          
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                  <Image
                    src="/images/meat-stay-good-refrigerator.webp"
                    alt="حفظ اللحوم في الثلاجة"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">كيف تحافظ على اللحوم في الثلاجة</h3>
                  <p className="text-sm text-muted-foreground">
                    نصائح مهمة للحفاظ على جودة اللحوم المجمدة وضمان سلامتها لأطول فترة ممكنة
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                  <Image
                    src="/images/food-at-room-temperature.webp"
                    alt="الطعام في درجة حرارة الغرفة"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">مخاطر ترك الطعام خارج التبريد</h3>
                  <p className="text-sm text-muted-foreground">
                    أهمية الحفاظ على سلسلة التبريد وتجنب ترك الأطعمة في درجة حرارة الغرفة
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                  <Image
                    src="/images/frozen-food-facts.webp"
                    alt="حقائق عن الطعام المجمد"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">حقائق مهمة عن الطعام المجمد</h3>
                  <p className="text-sm text-muted-foreground">
                    معلومات علمية وحقائق مفيدة حول الأطعمة المجمدة وفوائدها
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <div className="flex items-start gap-4">
                <div className="relative w-24 h-24 rounded-lg overflow-hidden">
                  <Image
                    src="/images/chicken-still-good-in-freezer.webp"
                    alt="الدجاج المحفوظ في الفريزر"
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold mb-2">مدة صلاحية الدجاج في الفريزر</h3>
                  <p className="text-sm text-muted-foreground">
                    كيفية معرفة صلاحية الدجاج المجمد والطرق الصحيحة لتخزينه
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Topics */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-8">المواضيع الشائعة</h2>
          <div className="flex flex-wrap justify-center gap-4">
            <Badge variant="outline" className="text-base px-4 py-2">سلامة الغذاء</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">إدارة المطاعم</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">سلسلة التبريد</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">إدارة المخزون</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">الجودة والاعتماد</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">التغذية</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">اللوجستيات</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">التوريد</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">نصائح الطبخ</Badge>
            <Badge variant="outline" className="text-base px-4 py-2">الوصفات</Badge>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-muted/30">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            هل تريد المزيد من المعلومات؟
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            تواصل مع خبرائنا للحصول على استشارات مخصصة لاحتياجات مطعمك
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" asChild>
              <Link href="/rfq">اطلب استشارة</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                تواصل عبر واتساب
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
