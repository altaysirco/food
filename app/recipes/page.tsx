import { Metadata } from 'next'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import JsonLd from '@/components/shared/json-ld'
import VideoPlayer from '@/components/shared/video-player'
import { siteConfig } from '@/config/site'
import { Clock, Users, ChefHat, Star } from 'lucide-react'

export const metadata: Metadata = {
  title: 'وصفات ونصائح الطبخ - أطباق مميزة باستخدام منتجاتنا',
  description: 'اكتشف وصفات شهية ونصائح طبخ احترافية باستخدام منتجاتنا المجمدة عالية الجودة. وصفات مجربة من شيفات محترفين.',
  openGraph: {
    title: 'وصفات ونصائح الطبخ - أطباق مميزة باستخدام منتجاتنا',
    description: 'اكتشف وصفات شهية ونصائح طبخ احترافية باستخدام منتجاتنا المجمدة عالية الجودة. وصفات مجربة من شيفات محترفين.',
  },
}

export default function RecipesPage() {
  const recipes = [
    {
      id: 1,
      title: 'دجاج محمر بالثوم والأعشاب',
      description: 'وصفة كلاسيكية للدجاج المحمر بنكهة الثوم والأعشاب الطازجة',
      difficulty: 'متوسط',
      prepTime: '20 دقيقة',
      cookTime: '45 دقيقة',
      serves: '4-6 أشخاص',
      image: '/images/garlic-herb-roast-chicken.webp',
      category: 'دواجن',
      ingredients: [
        'دجاج كامل 1.2 كيلو (من منتجاتنا)',
        '3 فصوص ثوم مفروم',
        'ملعقة كبيرة زعتر مجفف',
        'ملعقة كبيرة إكليل الجبل',
        'زيت زيتون',
        'ملح وفلفل أسود'
      ],
      steps: [
        'اتركي الدجاج يذوب في الثلاجة لمدة 24 ساعة',
        'اخلطي الثوم مع الأعشاب وزيت الزيتون',
        'ادعكي الدجاج بالخليط من الداخل والخارج',
        'اتركيه ينقع لمدة ساعتين على الأقل',
        'اشوي في الفرن على 180 درجة لمدة 45 دقيقة'
      ]
    },
    {
      id: 2,
      title: 'ريش لحم بطيئة الطبخ',
      description: 'ريش لحم طرية ولذيذة مطبوخة ببطء للحصول على أفضل نكهة',
      difficulty: 'سهل',
      prepTime: '15 دقيقة',
      cookTime: '3 ساعات',
      serves: '6-8 أشخاص',
      image: '/images/slow-cooker-beef-riblets.webp',
      category: 'لحوم',
      ingredients: [
        'ريش لحم 2 كيلو (من منتجاتنا)',
        'بصلتان مقطعتان',
        'صلصة طماطم',
        'عسل',
        'خل التفاح',
        'بهارات مشكلة'
      ],
      steps: [
        'اتركي الريش تذوب تماماً',
        'تبلي الريش بالبهارات والملح',
        'اقلي البصل حتى يذبل',
        'أضيفي الريش واتركيها تنضج ببطء',
        'أضيفي الصلصة والعسل في النهاية'
      ]
    },
    {
      id: 3,
      title: 'شوي الستيك المجمد',
      description: 'تقنية احترافية لشوي الستيك المجمد والحصول على نتائج مثالية',
      difficulty: 'متقدم',
      prepTime: '10 دقائق',
      cookTime: '15 دقيقة',
      serves: '2-4 أشخاص',
      image: '/images/grill-frozen-steak.webp',
      category: 'لحوم',
      ingredients: [
        'قطع ستيك مجمدة (من منتجاتنا)',
        'زيت نباتي',
        'ملح البحر',
        'فلفل أسود مطحون',
        'زبدة',
        'أعشاب طازجة'
      ],
      steps: [
        'لا تذوبي الستيك - اشويه مجمداً',
        'سخني المقلاة جيداً',
        'ضعي قليل من الزيت',
        'اشوي الستيك من كل جهة 3-4 دقائق',
        'أضيفي الزبدة والأعشاب في النهاية'
      ]
    },
    {
      id: 4,
      title: 'دجاج بارميزان مقرمش',
      description: 'طبق إيطالي كلاسيكي بطعم مميز ومقرمش من الخارج',
      difficulty: 'متوسط',
      prepTime: '25 دقيقة',
      cookTime: '30 دقيقة',
      serves: '4 أشخاص',
      image: '/images/parmesan-crusted-chicken-recipe.webp',
      category: 'دواجن',
      ingredients: [
        'صدور دجاج 800 جم (من منتجاتنا)',
        'جبن بارميزان مبشور',
        'فتات الخبز',
        'بيض مخفوق',
        'دقيق',
        'أعشاب إيطالية'
      ],
      steps: [
        'اتركي صدور الدجاج تذوب كاملاً',
        'اطرقي الصدور برفق لتصبح رقيقة',
        'اغمسي في الدقيق ثم البيض ثم خليط البارميزان',
        'اقلي في زيت ساخن حتى يصبح ذهبي',
        'قدمي مع صلصة الطماطم'
      ]
    },
    {
      id: 5,
      title: 'تدخين الخروف الكامل',
      description: 'تقنية تدخين احترافية للخروف الكامل للمناسبات الكبيرة',
      difficulty: 'خبير',
      prepTime: '2 ساعة',
      cookTime: '8-12 ساعة',
      serves: '30-50 شخص',
      image: '/images/smoke-whole-lamb.webp',
      category: 'لحوم',
      ingredients: [
        'خروف كامل أو نصف خروف',
        'خليط البهارات الخاصة',
        'ملح خشن',
        'خشب التدخين (البلوط أو الكرز)',
        'زيت زيتون',
        'أعشاب طازجة'
      ],
      steps: [
        'حضري الخروف وتبليه قبل 24 ساعة',
        'جهزي المدخن وحافظي على درجة حرارة ثابتة',
        'ضعي الخروف واتركيه ينضج ببطء',
        'راقبي درجة الحرارة الداخلية',
        'اتركيه يرتاح قبل التقطيع'
      ]
    },
    {
      id: 6,
      title: 'تحضير البازلاء المجمدة',
      description: 'طرق مختلفة لتحضير البازلاء المجمدة مع الحفاظ على القيمة الغذائية',
      difficulty: 'سهل',
      prepTime: '5 دقائق',
      cookTime: '10 دقائق',
      serves: '4-6 أشخاص',
      image: '/images/cook-frozen-peas.webp',
      category: 'خضروات',
      ingredients: [
        'بازلاء مجمدة 500 جم',
        'زبدة',
        'بصل صغير مفروم',
        'نعناع طازج',
        'ملح وفلفل'
      ],
      steps: [
        'لا تذوبي البازلاء - استخدميها مجمدة',
        'سخني الزبدة وأضيفي البصل',
        'أضيفي البازلاء واتركيها تطبخ 5-7 دقائق',
        'تبلي بالملح والفلفل',
        'زيني بالنعناع الطازج'
      ]
    }
  ]

  const cookingTips = [
    {
      title: 'نصائح التعامل مع اللحوم المجمدة',
      tips: [
        'اتركي اللحوم تذوب في الثلاجة وليس في درجة حرارة الغرفة',
        'لا تعيدي تجميد اللحوم بعد الذوبان',
        'استخدمي ميزان حرارة للتأكد من النضج',
        'اتركي اللحم يرتاح قبل التقطيع للحفاظ على العصارة'
      ],
      image: '/images/raw-meat.webp'
    },
    {
      title: 'أسرار الشاورما المثالية',
      tips: [
        'استخدمي شاورما عالية الجودة من منتجاتنا الجاهزة',
        'اشوي على نار متوسطة مع التحريك المستمر',
        'أضيفي البصل والطماطم في النهاية',
        'قدمي مع الخبز الطازج والسلطات'
      ],
      image: '/images/slicing-shawarma.webp'
    },
    {
      title: 'طبخ الخضروات المجمدة',
      tips: [
        'لا تذوبي الخضروات قبل الطبخ',
        'استخدمي القليل من الماء للحفاظ على العناصر الغذائية',
        'أضيفي التوابل في النهاية',
        'تجنبي الطبخ الزائد للحفاظ على اللون والقوام'
      ],
      image: '/images/frozen-green-peas.webp'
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
        "name": "الوصفات",
        "item": `https://${siteConfig.domain}/recipes`
      }
    ]
  }

  const recipeSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "وصفات فودز سبلاي",
    "description": "وصفات مميزة باستخدام منتجاتنا المجمدة عالية الجودة",
    "itemListElement": recipes.map((recipe, index) => ({
      "@type": "Recipe",
      "position": index + 1,
      "name": recipe.title,
      "description": recipe.description,
      "prepTime": `PT${recipe.prepTime.replace(' دقيقة', 'M')}`,
      "cookTime": `PT${recipe.cookTime.replace(' ساعة', 'H').replace(' دقيقة', 'M')}`,
      "recipeYield": recipe.serves,
      "recipeCategory": recipe.category,
      "image": `https://${siteConfig.domain}${recipe.image}`
    }))
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={recipeSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container text-center">
          <ChefHat className="mx-auto h-16 w-16 text-primary mb-4" />
          <h1 className="text-4xl font-bold mb-4">وصفات ونصائح الطبخ</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            اكتشف وصفات شهية ونصائح طبخ احترافية باستخدام منتجاتنا المجمدة عالية الجودة. 
            وصفات مجربة من شيفات محترفين لمساعدتك في تطوير قائمة طعام مميزة.
          </p>
        </div>
      </section>

      {/* Featured Recipe */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">الوصفة المميزة</h2>
          <Card className="overflow-hidden max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-96">
                <Image
                  src={recipes[0].image}
                  alt={recipes[0].title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  <Badge variant="secondary">{recipes[0].category}</Badge>
                  <Badge variant="outline">{recipes[0].difficulty}</Badge>
                </div>
                <h3 className="text-2xl font-bold mb-4">{recipes[0].title}</h3>
                <p className="text-muted-foreground mb-6">{recipes[0].description}</p>
                
                <div className="grid grid-cols-3 gap-4 mb-6 text-center">
                  <div>
                    <Clock className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-sm font-medium">التحضير</p>
                    <p className="text-xs text-muted-foreground">{recipes[0].prepTime}</p>
                  </div>
                  <div>
                    <ChefHat className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-sm font-medium">الطبخ</p>
                    <p className="text-xs text-muted-foreground">{recipes[0].cookTime}</p>
                  </div>
                  <div>
                    <Users className="h-5 w-5 mx-auto mb-1 text-primary" />
                    <p className="text-sm font-medium">الكمية</p>
                    <p className="text-xs text-muted-foreground">{recipes[0].serves}</p>
                  </div>
                </div>

                <Button size="lg" className="w-full">
                  اطلب المكونات الآن
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Recipe Collection */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">مجموعة الوصفات</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {recipes.slice(1).map((recipe) => (
              <Card key={recipe.id} className="overflow-hidden card-hover">
                <div className="relative h-48">
                  <Image
                    src={recipe.image}
                    alt={recipe.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-black">
                      {recipe.category}
                    </Badge>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg line-clamp-2">{recipe.title}</CardTitle>
                  <CardDescription className="line-clamp-2">{recipe.description}</CardDescription>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {recipe.prepTime}
                    </div>
                    <div className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {recipe.serves}
                    </div>
                  </div>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Cooking Tips */}
      <section className="section">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">نصائح الطبخ الاحترافية</h2>
          <div className="grid gap-8 lg:grid-cols-3">
            {cookingTips.map((tip, index) => (
              <Card key={index} className="overflow-hidden">
                <div className="relative h-48">
                  <Image
                    src={tip.image}
                    alt={tip.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 right-4 text-white">
                    <h3 className="font-bold">{tip.title}</h3>
                  </div>
                </div>
                <CardContent className="p-6">
                  <ul className="space-y-2">
                    {tip.tips.map((tipItem, tipIndex) => (
                      <li key={tipIndex} className="flex items-start gap-2">
                        <Star className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm">{tipItem}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Video Cooking Demonstrations */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">عروض الطبخ المرئية</h2>
          
          <div className="grid gap-6 md:grid-cols-2">
            <VideoPlayer
              src="/videos/beef-shawarma.mp4"
              title="تحضير شاورما اللحم"
              description="شاهد كيفية تحضير شاورما اللحم بطريقة احترافية"
              className="h-80"
              poster="/images/beef-shawarma.webp"
            />
            <VideoPlayer
              src="/videos/chicken-shawarma-cone.mp4"
              title="إعداد شاورما الدجاج"
              description="تقنيات إعداد شاورما الدجاج على المخروط"
              className="h-80"
              poster="/images/chicken-shawarma-cone-skewer.webp"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            جرب هذه الوصفات مع منتجاتنا
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            احصل على أجود المكونات لتحضير هذه الوصفات الشهية
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <Link href="/products">تصفح المنتجات</Link>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <Link href="/rfq">اطلب المكونات</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
