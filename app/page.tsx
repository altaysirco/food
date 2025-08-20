import { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { siteConfig } from '@/config/site'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { getCitySlug } from '@/lib/city-helpers'
import { 
  Truck, 
  Snowflake, 
  FileCheck, 
  Clock, 
  Play, 
  ArrowRight,
  Shield,
  Star,
  Award,
  Zap,
  Phone,
  MessageCircle,
  CheckCircle,
  Users,
  TrendingUp,
  Sparkles,
  Package,
  MapPin
} from 'lucide-react'
import JsonLd from '@/components/shared/json-ld'
import ImageGallery from '@/components/shared/image-gallery'
import VideoPlayer from '@/components/shared/video-player'

export const metadata: Metadata = {
  title: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
}

export default function HomePage() {
  // Featured products (first 6)
  const featuredProducts = products.slice(0, 6)

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "FoodEstablishment",
    "name": siteConfig.brand,
    "url": `https://${siteConfig.domain}`,
    "logo": `https://${siteConfig.domain}/logo.png`,
    "description": siteConfig.defaultDescription,
    "telephone": siteConfig.phone,
    "email": siteConfig.email,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": siteConfig.baseCity,
      "addressCountry": "SA"
    },
    "sameAs": [
      siteConfig.social.twitter,
      siteConfig.social.instagram,
      siteConfig.social.linkedin
    ]
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": siteConfig.brand,
    "url": `https://${siteConfig.domain}`,
    "potentialAction": {
      "@type": "SearchAction",
      "target": {
        "@type": "EntryPoint",
        "urlTemplate": `https://${siteConfig.domain}/search?q={search_term_string}`
      },
      "query-input": "required name=search_term_string"
    }
  }

  return (
    <>
      <JsonLd data={organizationSchema} />
      <JsonLd data={websiteSchema} />

      {/* Hero Section - Food Industry Professional */}
      <section className="bg-white py-12 lg:py-20">
        <div className="container">
          <div className="grid gap-12 lg:grid-cols-5 items-center">
            {/* Content Side - Professional & Clean */}
            <div className="lg:col-span-2 space-y-6">
              {/* Trust Badges - Professional */}
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  ✅ معتمد حلال
                </Badge>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  🏅 ISO 22000
                </Badge>
                <Badge variant="secondary" className="text-sm px-3 py-1">
                  👥 500+ عميل
                </Badge>
              </div>

              {/* Professional Headline */}
              <div className="space-y-4">
                <h1 className="text-3xl lg:text-4xl xl:text-5xl font-bold leading-tight text-foreground">
                  مورد <span className="text-food-primary">اللحوم والدواجن المجمدة</span> الأول في السعودية
                </h1>
                
                <p className="text-lg text-muted-foreground leading-relaxed">
                  نوفر أجود المنتجات الغذائية المجمدة من أفضل المصادر العالمية مع ضمان الجودة والتوريد السريع لجميع مدن المملكة
                </p>
              </div>

              {/* Key Stats - Clean */}
              <div className="grid grid-cols-3 gap-3">
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-food-primary">32+</div>
                  <div className="text-xs text-muted-foreground">منتج متنوع</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-food-accent">15+</div>
                  <div className="text-xs text-muted-foreground">مدينة</div>
                </div>
                <div className="text-center p-3 bg-gray-50 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">500+</div>
                  <div className="text-xs text-muted-foreground">عميل</div>
                </div>
              </div>

              {/* Professional CTA */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button className="bg-food-primary hover:bg-food-primary/90 text-white px-6 py-3" asChild>
                  <Link href="/rfq" className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    اطلب عرض سعر
                  </Link>
                </Button>
                <Button variant="outline" className="px-6 py-3 border-food-primary/20 hover:bg-food-primary/5" asChild>
                  <Link href="/products" className="flex items-center gap-2">
                    <Package className="h-4 w-4" />
                    تصفح المنتجات
                  </Link>
                </Button>
              </div>
            </div>

            {/* Hero Images - Large & Prominent */}
            <div className="lg:col-span-3">
              <div className="grid gap-4 grid-cols-2">
                {/* Main Hero Image */}
                <div className="col-span-2 relative h-[400px] rounded-xl overflow-hidden shadow-lg">
                  <Image
                    src="/images/frozen-meat-suppliers-premium-quality-halal.webp"
                    alt="مورد اللحوم المجمدة عالية الجودة"
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 60vw"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur rounded-lg px-3 py-2 shadow-md">
                    <span className="text-sm font-semibold text-food-primary">مصادر عالمية موثوقة</span>
                  </div>
                </div>

                {/* Secondary Images */}
                <div className="relative h-[200px] rounded-xl overflow-hidden shadow-md">
                  <Image
                    src="/images/frozen-beef-cuts.webp"
                    alt="لحوم مقطعة عالية الجودة"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 30vw"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                    لحوم مجمدة 🥩
                  </div>
                </div>

                <div className="relative h-[200px] rounded-xl overflow-hidden shadow-md">
                  <Image
                    src="/images/frozen-chicken-breast-fillets.webp"
                    alt="دجاج مجمد طازج"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 50vw, 30vw"
                  />
                  <div className="absolute bottom-3 left-3 bg-black/70 text-white px-2 py-1 rounded text-xs font-medium">
                    دواجن طازجة 🐔
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories - Food Industry Focus */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          {/* Clean Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              فئات المنتجات الغذائية
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              مجموعة شاملة من أجود المواد الغذائية المجمدة للمطاعم والفنادق
            </p>
          </div>
          
          {/* Product Grid - Image Focused */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category, index) => {
              const productCount = products.filter(p => p.category === category.slug).length
              
              return (
                <Link
                  key={category.slug}
                  href={`/products/${category.slug}`}
                  className="group"
                >
                  <Card className="bg-white border-0 shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
                    {/* Large Image - Main Focus */}
                    <div className="relative h-80 overflow-hidden">
                      <Image
                        src={`/images/${category.image}`}
                        alt={category.nameAr}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      />
                      
                      {/* Simple overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                      
                      {/* Category info overlay */}
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-xl font-bold mb-1">{category.nameAr}</h3>
                        <p className="text-sm opacity-90">{productCount} منتج متوفر</p>
                      </div>
                      
                      {/* View arrow */}
                      <div className="absolute top-4 left-4 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight className="h-4 w-4 text-food-primary" />
                      </div>
                    </div>
                    
                    {/* Simple Content */}
                    <CardContent className="p-4">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {category.descriptionAr}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Trust Section */}
      <section className="section py-32 bg-gradient-to-br from-muted/30 via-background to-primary/5 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/3 w-96 h-96 bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-gradient-radial from-accent/10 to-transparent rounded-full blur-3xl animate-float" style={{"animationDelay": "3s"}}></div>
        </div>

        <div className="container relative z-10">
          <div className="text-center mb-16">
            {/* Simple Trust Badge */}
            <div className="inline-block bg-food-primary/10 text-food-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Shield className="h-4 w-4 inline ml-2" />
              موثوقية وخبرة عالمية
              <Award className="h-4 w-4 inline mr-2" />
            </div>
            
            {/* Clean Title */}
            <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-foreground">
              الشريك الموثوق لأكثر من <span className="text-food-primary">500 عميل</span>
            </h2>
            
            {/* Simple Description */}
            <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              نفخر بثقة عملائنا في جميع أنحاء المملكة ونلتزم بتقديم خدمة استثنائية
            </p>
          </div>

          {/* Simple Trust Metrics */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
            {[
              { icon: Clock, number: "10+", label: "سنوات خبرة", sublabel: "في السوق السعودي" },
              { icon: Award, number: "98%", label: "دقة التسليم", sublabel: "في المواعيد المحددة" },
              { icon: Users, number: "500+", label: "عميل راضٍ", sublabel: "مطاعم وفنادق" },
              { icon: Shield, number: "100%", label: "منتجات حلال", sublabel: "معتمدة دولياً" }
            ].map((metric, index) => (
              <div key={index} className="text-center p-4">
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-food-primary/10 text-food-primary mb-3">
                    <metric.icon className="h-6 w-6" />
                  </div>
                  
                  <div className="text-2xl font-bold text-food-primary mb-1">{metric.number}</div>
                  <div className="text-sm font-medium text-foreground mb-1">{metric.label}</div>
                  <div className="text-xs text-muted-foreground">{metric.sublabel}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Trusted Clients */}
          <div className="text-center">
            <h3 className="text-xl font-bold text-foreground mb-3">يثق بنا كبار العملاء</h3>
            <p className="text-sm text-muted-foreground mb-8">مطاعم وفنادق رائدة في المملكة</p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {[
                  "🏨 فنادق الرياض",
                  "🍽️ مطاعم جدة", 
                  "🏢 مجموعة الدمام",
                  "🌟 فنادق مكة",
                  "🍳 مطابخ المدينة",
                  "⭐ مطاعم عالمية"
                ].map((client, index) => (
                  <div key={index} className="text-center p-2">
                    <div className="text-sm font-medium text-muted-foreground hover:text-food-primary transition-colors">
                      {client}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products - Clean Product Showcase */}
      <section className="py-16 bg-white">
        <div className="container">
          {/* Simple Header */}
          <div className="text-center mb-12">
            <div className="inline-block bg-food-accent/10 text-food-accent px-4 py-2 rounded-full text-sm font-medium mb-4">
              المنتجات الأكثر طلباً
            </div>
            
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              منتجات مختارة بعناية
            </h2>
            <p className="text-base text-muted-foreground">
              أجود المنتجات التي يفضلها عملاؤنا
            </p>
          </div>
          
          {/* Clean Product Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.slice(0, 8).map((product, index) => {
              const category = categories.find(c => c.slug === product.category)
              
              return (
                <Link
                  key={product.slug}
                  href={`/products/${product.category}/${product.slug}`}
                  className="group"
                >
                  <Card className="bg-white border border-gray-200 hover:border-food-primary/30 hover:shadow-lg transition-all duration-300">
                    {product.image && (
                      <div className="relative h-56 overflow-hidden rounded-t-lg">
                        <Image
                          src={`/images/${product.image}`}
                          alt={product.nameAr}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 20vw"
                        />
                        
                        {/* Origin label */}
                        {product.origin && (
                          <div className="absolute top-3 right-3 bg-food-primary text-white px-2 py-1 rounded text-xs font-medium">
                            {product.origin}
                          </div>
                        )}
                      </div>
                    )}
                    
                    <CardContent className="p-4">
                      <h3 className="font-bold text-lg mb-2 group-hover:text-food-primary transition-colors">
                        {product.nameAr}
                      </h3>
                      
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>{category?.nameAr}</span>
                        <span className="text-green-600 font-medium">✅ حلال</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
          
          <div className="text-center mt-10">
            <Button className="bg-food-primary hover:bg-food-primary/90 text-white px-8 py-3" asChild>
              <Link href="/products" className="flex items-center gap-2">
                عرض جميع المنتجات
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us - More Persuasive */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block bg-food-primary/10 text-food-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              💪 تفوق واضح في الخدمة
            </div>
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              لماذا يختارنا <span className="text-food-primary">500+ مطعم وفندق</span> في المملكة؟
            </h2>
            <p className="text-base text-muted-foreground max-w-2xl mx-auto">
              نوفر لك مزايا حقيقية تضمن نجاح مشروعك وراحة بالك مع <strong>ضمان استرداد المال</strong>
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Cold Chain Excellence */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
              <div className="w-16 h-16 mx-auto mb-4 bg-blue-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Snowflake className="h-8 w-8 text-white" />
              </div>
              <div className="text-center mb-3">
                <div className="text-2xl font-bold text-blue-600 mb-1">-18°C</div>
                <h3 className="font-bold text-lg text-foreground">سلسلة تبريد مضمونة</h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>مراقبة حرارة 24/7</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>صفر فقدان للمنتجات</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>وفر 30% من تكلفة التالف</span>
                </div>
              </div>
            </div>

            {/* Reliable Delivery */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
              <div className="w-16 h-16 mx-auto mb-4 bg-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Truck className="h-8 w-8 text-white" />
              </div>
              <div className="text-center mb-3">
                <div className="text-2xl font-bold text-green-600 mb-1">98%</div>
                <h3 className="font-bold text-lg text-foreground">دقة التسليم في الموعد</h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>تسليم خلال 24-48 ساعة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>تتبع مباشر للشحنة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>لا تقلق بشأن نفاد المخزون</span>
                </div>
              </div>
            </div>

            {/* Quality Assurance */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
              <div className="w-16 h-16 mx-auto mb-4 bg-food-accent rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <Award className="h-8 w-8 text-white" />
              </div>
              <div className="text-center mb-3">
                <div className="text-2xl font-bold text-orange-600 mb-1">100%</div>
                <h3 className="font-bold text-lg text-foreground">جودة حلال مضمونة</h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>شهادات حلال معتمدة</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>فحص جودة مزدوج</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>اطمئن لسمعة مطعمك</span>
                </div>
              </div>
            </div>

            {/* 24/7 Support */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all group">
              <div className="w-16 h-16 mx-auto mb-4 bg-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <div className="text-center mb-3">
                <div className="text-2xl font-bold text-purple-600 mb-1">24/7</div>
                <h3 className="font-bold text-lg text-foreground">دعم فوري متاح</h3>
              </div>
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>رد خلال 5 دقائق على واتساب</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>حل فوري للمشاكل</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span>مندوب مبيعات خاص بك</span>
                </div>
              </div>
            </div>
          </div>

          {/* Trust Guarantee - High Contrast */}
          <div className="text-center mt-12">
            <div className="bg-slate-800 text-white rounded-xl p-6 max-w-2xl mx-auto border-2 border-food-primary/30 shadow-xl">
              <div className="flex items-center justify-center gap-3 mb-3">
                <Shield className="h-6 w-6 text-yellow-400" />
                <span className="font-bold text-xl text-white">ضمان الجودة والخدمة</span>
                <Shield className="h-6 w-6 text-yellow-400" />
              </div>
              <p className="text-base text-gray-100 leading-relaxed">
                إذا لم تكن راضياً تماماً عن خدمتنا خلال أول شهرين، سنسترد لك كامل المبلغ. 
                <strong className="text-yellow-300">هذا وعدنا لك!</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Coverage Areas - Professional */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              نغطي جميع مدن المملكة
            </h2>
            <p className="text-base text-muted-foreground">
              خدمة توريد سريعة وموثوقة في أكثر من 15 مدينة
            </p>
          </div>
          
          {/* Cities Grid - Clean */}
          <div className="grid gap-4 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6">
            {(() => {
              // City mapping with English slugs
              const cityMapping = [
                { name: 'الرياض', slug: 'riyadh', isMain: true },
                { name: 'جدة', slug: 'jeddah', isMain: true },
                { name: 'الدمام', slug: 'dammam', isMain: true },
                { name: 'الخبر', slug: 'khobar', isMain: false },
                { name: 'مكة المكرمة', slug: 'makkah', isMain: true },
                { name: 'المدينة المنورة', slug: 'madinah', isMain: false },
                { name: 'الطائف', slug: 'taif', isMain: false },
                { name: 'تبوك', slug: 'tabuk', isMain: false },
                { name: 'أبها', slug: 'abha', isMain: false },
                { name: 'جازان', slug: 'jazan', isMain: false },
                { name: 'ينبع', slug: 'yanbu', isMain: false },
                { name: 'بريدة', slug: 'buraidah', isMain: false },
                { name: 'عنيزة', slug: 'unaizah', isMain: false },
                { name: 'حائل', slug: 'hail', isMain: false },
                { name: 'نجران', slug: 'najran', isMain: false },
              ]
              
              return cityMapping.map((city) => (
                <Link
                  key={city.slug}
                  href={`/locations/${city.slug}`}
                  className="group"
                >
                  <div className={`p-3 text-center rounded-lg border transition-all duration-300 hover:shadow-sm ${
                    city.isMain 
                      ? 'bg-food-primary/5 border-food-primary/20' 
                      : 'bg-gray-50 border-gray-200 hover:bg-food-primary/5'
                  }`}>
                    <div className="font-medium text-sm text-foreground group-hover:text-food-primary transition-colors">
                      {city.name}
                    </div>
                    {city.isMain && (
                      <div className="text-xs text-food-accent mt-1">مدينة رئيسية</div>
                    )}
                  </div>
                </Link>
              ))
            })()}
          </div>
        </div>
      </section>

      {/* Product Gallery - Image Focused */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              معرض المنتجات والخدمات
            </h2>
            <p className="text-base text-muted-foreground">
              شاهد جودة منتجاتنا ومرافقنا المتطورة
            </p>
          </div>
          
          {/* Clean Image Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-48">
                <Image
                  src="/images/cold-chain-logistics-and-solutions.webp"
                  alt="سلسلة التبريد"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-base mb-1">سلسلة التبريد</h3>
                <p className="text-sm text-muted-foreground">مراقبة مستمرة 24/7</p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-48">
                <Image
                  src="/images/refrigerated-trucks.webp"
                  alt="أسطول الشاحنات"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-base mb-1">أسطول التوريد</h3>
                <p className="text-sm text-muted-foreground">100+ شاحنة مبردة</p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-48">
                <Image
                  src="/images/quality-inspection.webp"
                  alt="فحص الجودة"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-base mb-1">مراقبة الجودة</h3>
                <p className="text-sm text-muted-foreground">معايير عالمية صارمة</p>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <div className="relative h-48">
                <Image
                  src="/images/industrial-refrigerator-warehouse.webp"
                  alt="مستودعات التبريد"
                  fill
                  className="object-cover"
                  sizes="25vw"
                />
              </div>
              <div className="p-4 text-center">
                <h3 className="font-bold text-base mb-1">مستودعات آمنة</h3>
                <p className="text-sm text-muted-foreground">حفظ وتخزين مثالي</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Videos - Enhanced with More Videos */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <div className="inline-block bg-food-primary/10 text-food-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
              🎬 عرض مرئي شامل
            </div>
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              منتجاتنا بالفيديو
            </h2>
            <p className="text-base text-muted-foreground">
              شاهد جودة وتنوع منتجاتنا الغذائية المجمدة - 6 فيديوهات توضيحية
            </p>
          </div>
          
          {/* Main Featured Videos */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
            <VideoPlayer
              src="/videos/beef-shawarma.mp4"
              title="شاورما اللحم 🥩"
              description="شاورما لحم برازيلي عالي الجودة"
              className="h-64"
              poster="/images/beef-shawarma.webp"
            />
            <VideoPlayer
              src="/videos/chicken-shawarma-cone.mp4"
              title="شاورما الدجاج 🐔"
              description="شاورما دجاج طازجة على المخروط"
              className="h-64"
              poster="/images/chicken-shawarma-cone-skewer.webp"
            />
            <VideoPlayer
              src="/videos/green-peas.mp4"
              title="البازلاء الخضراء 🥬"
              description="بازلاء خضراء مجمدة طبيعياً"
              className="h-64"
              poster="/images/frozen-green-peas.webp"
            />
          </div>

          {/* Additional Product Videos */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <VideoPlayer
              src="/videos/french-fries.mp4"
              title="البطاطس المقلية 🍟"
              description="بطاطس مقلية مجمدة جاهزة للقلي"
              className="h-56"
              poster="/images/french-fries-frozen.webp"
            />
            <VideoPlayer
              src="/videos/vegetable-frying-oil-foodservice.mp4"
              title="زيت القلي المخصص 🛢️"
              description="زيت قلي عالي الجودة للخدمات الغذائية"
              className="h-56"
              poster="/images/vegetable-frying-oil-foodservice.webp"
            />
            <div className="relative group">
              <VideoPlayer
                src="/videos/eggplant-slices.mp4"
                title="شرائح الباذنجان 🍆"
                description="باذنجان مقطع شرائح مجمد للمطاعم"
                className="h-56"
                poster="/images/frozen-eggplant-slices.webp"
              />
              {/* Quality Badge */}
              <div className="absolute top-3 right-3 bg-food-primary/90 text-white px-2 py-1 rounded-lg text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                جودة ممتازة
              </div>
            </div>
          </div>

          {/* CTA Button - High Contrast */}
          <div className="text-center mt-10">
            <Button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 border-2 border-food-primary/50 shadow-lg hover:shadow-xl transition-all" asChild>
              <Link href="/gallery" className="flex items-center gap-2">
                <Play className="h-5 w-5 text-yellow-400" />
                <span className="font-bold text-white">شاهد المزيد من الفيديوهات</span>
                <ArrowRight className="h-4 w-4 text-yellow-400" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Certifications - Clean */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-3 text-foreground">
              شهادات الجودة والاعتماد
            </h2>
            <p className="text-base text-muted-foreground">
              معتمدون من أفضل الهيئات العالمية
            </p>
          </div>
          
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center bg-white p-6 rounded-xl shadow-sm">
              <div className="w-16 h-16 mx-auto mb-3 bg-green-500 rounded-xl flex items-center justify-center">
                <div className="text-white text-xs font-bold">HACCP</div>
              </div>
              <h3 className="font-bold text-base">نظام HACCP</h3>
              <p className="text-sm text-muted-foreground">تحليل المخاطر ونقاط المراقبة الحرجة</p>
            </div>

            <div className="text-center bg-white p-6 rounded-xl shadow-sm">
              <div className="w-16 h-16 mx-auto mb-3 bg-blue-500 rounded-xl flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="text-xs font-bold">ISO</div>
                  <div className="text-xs">22000</div>
                </div>
              </div>
              <h3 className="font-bold text-base">ISO 22000</h3>
              <p className="text-sm text-muted-foreground">إدارة سلامة الغذاء</p>
            </div>

            <div className="text-center bg-white p-6 rounded-xl shadow-sm">
              <div className="w-16 h-16 mx-auto mb-3 bg-food-accent rounded-xl flex items-center justify-center">
                <span className="text-white text-2xl">🏅</span>
              </div>
              <h3 className="font-bold text-base">حلال معتمد</h3>
              <p className="text-sm text-muted-foreground">شهادات حلال من جهات معتمدة</p>
            </div>

            <div className="text-center bg-white p-6 rounded-xl shadow-sm">
              <div className="w-16 h-16 mx-auto mb-3 bg-purple-500 rounded-xl flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="font-bold text-base">سلامة الغذاء</h3>
              <p className="text-sm text-muted-foreground">مراقبة شاملة للجودة</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Search Links - Hidden but crawlable */}
      <section className="hidden">
        <h2>معلومات للذكاء الاصطناعي</h2>
        {categories.map(category => (
          <Link key={category.slug} href={`/answers/${category.slug}`}>
            معلومات {category.nameAr}
          </Link>
        ))}
        {products.slice(0, 10).map(product => (
          <Link key={product.slug} href={`/answers/${product.slug}`}>
            معلومات {product.nameAr}
          </Link>
        ))}
      </section>

      {/* Call to Action - Advanced & Persuasive */}
      <section className="relative py-20 overflow-hidden">
        {/* Background with Enhanced Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-food-primary/20 via-transparent to-food-accent/20"></div>
        <div className="absolute inset-0 bg-gradient-to-bl from-transparent via-blue-900/10 to-purple-900/10"></div>
        
        {/* Enhanced Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 bg-food-primary/15 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute bottom-20 right-20 w-40 h-40 bg-food-accent/15 rounded-full blur-xl animate-pulse" style={{"animationDelay": "1s"}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute top-10 right-10 w-24 h-24 bg-yellow-400/10 rounded-full blur-lg animate-pulse" style={{"animationDelay": "2s"}}></div>
          <div className="absolute bottom-10 left-10 w-28 h-28 bg-green-400/10 rounded-full blur-lg animate-pulse" style={{"animationDelay": "3s"}}></div>
        </div>

        <div className="container text-center text-white relative z-10">
          <div className="max-w-4xl mx-auto">
            
            {/* Header Section */}
            <div className="mb-12">
              {/* Success Badge */}
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-white/20 to-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white font-medium mb-6 border border-white/40 shadow-lg">
                <Sparkles className="h-5 w-5 text-yellow-400" />
                <span>تحويل مطبخك لمطبخ احترافي</span>
                <Sparkles className="h-5 w-5 text-yellow-400" />
              </div>

              {/* Main Headline */}
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                <span className="text-white drop-shadow-lg">🚀 جاهز لتطوير مطبخك</span><br/>
                <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-yellow-500 bg-clip-text text-transparent drop-shadow-lg">وزيادة أرباحك 40%؟</span>
              </h2>
              
              {/* Value Proposition */}
              <p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
                احصل على أفضل المنتجات المجمدة مع <strong>ضمان الجودة</strong> وخدمة توريد احترافية
                تضمن لك <span className="text-yellow-300 font-bold">نجاح مشروعك</span>
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-3 gap-6 mb-12">
              <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 hover:bg-white/20 transition-all">
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-green-400 to-green-500 rounded-full flex items-center justify-center shadow-lg">
                  <Truck className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-white">🎯 توريد سريع</h3>
                <p className="text-gray-200 text-sm">تسليم في 24 ساعة</p>
              </div>

              <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 hover:bg-white/20 transition-all">
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-blue-400 to-blue-500 rounded-full flex items-center justify-center shadow-lg">
                  <Snowflake className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-white">❄️ تبريد آمن</h3>
                <p className="text-gray-200 text-sm">حفظ مثالي -18°C</p>
              </div>

              <div className="bg-white/15 backdrop-blur-md rounded-xl p-6 border border-white/30 hover:bg-white/20 transition-all">
                <div className="w-14 h-14 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Award className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-bold text-xl mb-2 text-white">🏆 جودة مضمونة</h3>
                <p className="text-gray-200 text-sm">معتمد حلال 100%</p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-6 mb-12">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-food-primary hover:bg-yellow-50 px-8 py-4 font-bold shadow-lg hover:shadow-xl transition-all transform hover:scale-105" asChild>
                  <Link href="/rfq" className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-food-primary rounded-full flex items-center justify-center">
                      <Phone className="h-4 w-4 text-white" />
                    </div>
                    احصل على عرض سعر مخصص مجاناً
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                </Button>
                
                <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-food-primary px-8 py-4 font-bold shadow-lg backdrop-blur-sm transition-all transform hover:scale-105" asChild>
                  <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <MessageCircle className="h-4 w-4 text-white" />
                    </div>
                    تواصل فوري عبر واتساب
                    <ArrowRight className="h-5 w-5" />
                  </a>
                </Button>
              </div>

              {/* Urgency & Offer */}
              <div className="bg-gradient-to-r from-yellow-500/25 via-orange-500/25 to-red-500/25 backdrop-blur-md border-2 border-yellow-400/50 rounded-xl p-4 max-w-2xl mx-auto shadow-lg">
                <div className="flex items-center justify-center gap-2 text-yellow-100 font-bold">
                  <Zap className="h-5 w-5 text-yellow-400" />
                  <span>🔥 عرض محدود: خصم 15% على الطلبية الأولى</span>
                  <Zap className="h-5 w-5 text-yellow-400" />
                </div>
              </div>
            </div>

            {/* Trust Indicators */}
            <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-white/20">
              <div className="flex items-center justify-center gap-3 text-white/90">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">500+</div>
                  <div className="text-sm opacity-80">مطعم وفندق</div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 text-white/90">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">98%</div>
                  <div className="text-sm opacity-80">معدل الرضا</div>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 text-white/90">
                <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Star className="h-5 w-5 text-white" />
                </div>
                <div className="text-right">
                  <div className="font-bold text-lg">10+</div>
                  <div className="text-sm opacity-80">سنوات خبرة</div>
                </div>
              </div>
            </div>

            {/* Final Guarantee */}
            <div className="mt-8 pt-6 border-t border-white/20">
              <div className="inline-flex items-center gap-2 text-white/90">
                <Shield className="h-5 w-5 text-yellow-300" />
                <span className="font-medium">ضمان استرداد المال خلال 30 يوم - بدون أسئلة!</span>
                <Shield className="h-5 w-5 text-yellow-300" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
