import { Metadata } from 'next'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import Link from 'next/link'
import JsonLd from '@/components/shared/json-ld'
import { siteConfig } from '@/config/site'
import { HelpCircle, Phone, MessageCircle } from 'lucide-react'

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة - كل ما تريد معرفته عن خدماتنا',
  description: 'إجابات شاملة على أكثر الأسئلة شيوعاً حول خدمات توريد اللحوم والدواجن المجمدة للمطاعم والفنادق في السعودية.',
  openGraph: {
    title: 'الأسئلة الشائعة - كل ما تريد معرفته عن خدماتنا',
    description: 'إجابات شاملة على أكثر الأسئلة شيوعاً حول خدمات توريد اللحوم والدواجن المجمدة للمطاعم والفنادق في السعودية.',
  },
}

export default function FAQPage() {
  const faqCategories = [
    {
      title: 'المنتجات والجودة',
      icon: '🥩',
      faqs: [
        {
          question: 'هل جميع المنتجات حلال؟',
          answer: 'نعم، جميع منتجاتنا حاصلة على شهادات الحلال المعتمدة من الجهات المختصة في بلد المنشأ والمملكة العربية السعودية. نحرص على أن تكون جميع اللحوم مذبوحة على الطريقة الإسلامية الصحيحة.'
        },
        {
          question: 'ما هي مصادر المنتجات؟',
          answer: 'نستورد منتجاتنا من أفضل المصادر العالمية وتشمل البرازيل للحوم البقرية، الهند للحوم المتنوعة، وروسيا لصدور الدجاج. جميع الموردين معتمدين ولديهم شهادات الجودة العالمية.'
        },
        {
          question: 'كيف تحافظون على جودة المنتجات أثناء النقل؟',
          answer: 'نحافظ على سلسلة التبريد من المصدر حتى التسليم باستخدام شاحنات مبردة حديثة ومستودعات مجهزة بأحدث أنظمة التبريد. نراقب درجة الحرارة على مدار الساعة لضمان الجودة.'
        },
        {
          question: 'ما هي مدة صلاحية المنتجات المجمدة؟',
          answer: 'تختلف مدة الصلاحية حسب نوع المنتج، ولكن عموماً تتراوح بين 12-24 شهر عند الحفظ في درجة -18 مئوية أو أقل. نوفر تواريخ الإنتاج والانتهاء واضحة على جميع العبوات.'
        }
      ]
    },
    {
      title: 'التوريد والتسليم',
      icon: '🚚',
      faqs: [
        {
          question: 'ما هي مناطق التوريد المتاحة؟',
          answer: 'نغطي جميع مدن المملكة العربية السعودية الرئيسية بما في ذلك الرياض، جدة، الدمام، مكة المكرمة، المدينة المنورة، والعديد من المدن الأخرى. يمكنكم الاطلاع على قائمة المدن الكاملة في صفحة مناطق التوريد.'
        },
        {
          question: 'كم تستغرق مدة التوريد؟',
          answer: 'للطلبات العادية، نوفر التوريد خلال 24-48 ساعة حسب المنطقة. للطلبات الطارئة، يمكننا التوريد خلال 4-6 ساعات في المدن الرئيسية. نحدد وقت التسليم الدقيق عند تأكيد الطلب.'
        },
        {
          question: 'هل يمكن جدولة التوريد المنتظم؟',
          answer: 'بالتأكيد، نوفر خدمة التوريد المجدول حسب احتياجاتك سواء كانت يومية، أسبوعية، أو شهرية. هذا يضمن توفر المنتجات دون انقطاع ويساعد في تخطيط ميزانيتك.'
        },
        {
          question: 'ما هي أوقات التسليم المتاحة؟',
          answer: 'نوفر التسليم من الساعة 6 صباحاً حتى 11 مساءً في معظم المدن. يمكن ترتيب توقيتات خاصة للطوارئ أو الطلبات الكبيرة خارج هذه الساعات.'
        }
      ]
    },
    {
      title: 'الأسعار والدفع',
      icon: '💰',
      faqs: [
        {
          question: 'كيف يتم تحديد الأسعار؟',
          answer: 'تعتمد أسعارنا على عدة عوامل منها نوع المنتج، الكمية المطلوبة، تكرار التوريد، والموقع الجغرافي. نوفر أسعار تنافسية وخصومات للكميات الكبيرة والعقود طويلة المدى.'
        },
        {
          question: 'ما هي طرق الدفع المتاحة؟',
          answer: 'نقبل الدفع عبر التحويل البنكي، الشيكات، والدفع النقدي عند التسليم. للعملاء المنتظمين، نوفر خيارات دفع مؤجل حسب الاتفاق.'
        },
        {
          question: 'هل توجد خصومات للكميات الكبيرة؟',
          answer: 'نعم، نوفر خصومات تدريجية للكميات الكبيرة والعقود طويلة المدى. كلما زادت الكمية أو مدة العقد، زادت نسبة الخصم المتاح.'
        },
        {
          question: 'هل يمكن الحصول على فاتورة رسمية؟',
          answer: 'بالطبع، نصدر فواتير رسمية لجميع المبيعات مع ضريبة القيمة المضافة. يمكنكم طلب الفاتورة إلكترونياً أو ورقياً حسب تفضيلكم.'
        }
      ]
    },
    {
      title: 'الطلبات والخدمات',
      icon: '📋',
      faqs: [
        {
          question: 'ما هو الحد الأدنى للطلب؟',
          answer: 'لا يوجد حد أدنى ثابت للطلب، حيث نسعى لخدمة جميع أحجام الأعمال. ولكن للاستفادة من أفضل الأسعار وتوفير رسوم التوصيل، ننصح بطلب كميات معقولة.'
        },
        {
          question: 'هل يمكن طلب منتجات مقطعة حسب المواصفات؟',
          answer: 'نعم، نوفر خدمة التقطيع حسب المواصفات المطلوبة. يمكنكم تحديد نوع وحجم التقطيع المناسب لاحتياجات مطبخكم، وسنقوم بتجهيز المنتجات وفقاً لذلك.'
        },
        {
          question: 'هل توفرون عينات للتجربة؟',
          answer: 'نعم، نوفر عينات مجانية للمطاعم والفنادق الجديدة للتأكد من جودة المنتجات قبل الطلب بكميات كبيرة. يمكن طلب العينات عبر الهاتف أو الواتساب.'
        },
        {
          question: 'كيف يمكن إلغاء أو تعديل الطلب؟',
          answer: 'يمكن تعديل أو إلغاء الطلب قبل البدء في التجهيز، عادة خلال 4 ساعات من تأكيد الطلب. بعد البدء في التجهيز، قد تطبق رسوم إضافية حسب حالة الطلب.'
        }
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
        "name": "الأسئلة الشائعة",
        "item": `https://${siteConfig.domain}/faq`
      }
    ]
  }

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqCategories.flatMap(category => 
      category.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    )
  }

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={faqSchema} />

      {/* Hero Section */}
      <section className="bg-gradient-to-bl from-primary/10 to-primary/5 py-16">
        <div className="container text-center">
          <HelpCircle className="mx-auto h-16 w-16 text-primary mb-4" />
          <h1 className="text-4xl font-bold mb-4">الأسئلة الشائعة</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            إجابات شاملة على أكثر الأسئلة شيوعاً حول خدماتنا ومنتجاتنا. 
            إذا لم تجد إجابة لسؤالك، لا تتردد في التواصل معنا.
          </p>
        </div>
      </section>

      {/* FAQ Categories */}
      <section className="section">
        <div className="container">
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => (
              <div key={categoryIndex}>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  {category.title}
                </h2>
                <Accordion type="single" collapsible className="w-full">
                  {category.faqs.map((faq, faqIndex) => (
                    <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                      <AccordionTrigger className="text-right">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent>
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Tips */}
      <section className="section bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold text-center mb-12">نصائح مفيدة</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">للطلبات الجديدة</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• ابدأ بطلب عينات للتجربة</li>
                  <li>• حدد احتياجاتك الشهرية</li>
                  <li>• اختر أوقات التسليم المناسبة</li>
                  <li>• استفسر عن الخصومات المتاحة</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">لضمان الجودة</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• تحقق من درجة حرارة التسليم</li>
                  <li>• افحص تواريخ الصلاحية</li>
                  <li>• تأكد من سلامة التعبئة</li>
                  <li>• أبلغ فوراً عن أي مشاكل</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">للتوفير</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm space-y-2 text-muted-foreground">
                  <li>• اطلب كميات أكبر للخصومات</li>
                  <li>• فكر في العقود طويلة المدى</li>
                  <li>• خطط للطلبات المجدولة</li>
                  <li>• استفد من العروض الموسمية</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="section bg-primary text-primary-foreground">
        <div className="container text-center">
          <h2 className="text-3xl font-bold mb-4">
            ما زال لديك أسئلة؟
          </h2>
          <p className="text-lg mb-8 text-primary-foreground/90">
            فريق خدمة العملاء جاهز لمساعدتك على مدار الساعة
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" asChild>
              <a href={`tel:${siteConfig.phone}`}>
                <Phone className="h-4 w-4 ml-2" />
                اتصل بنا: {siteConfig.phone}
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
              <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="h-4 w-4 ml-2" />
                واتساب
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Related Pages */}
      <section className="section">
        <div className="container">
          <h2 className="text-2xl font-bold text-center mb-8">قد يهمك أيضاً</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Button variant="outline" asChild className="h-16">
              <Link href="/products">
                <div className="text-center">
                  <div className="font-semibold">المنتجات</div>
                  <div className="text-xs text-muted-foreground">تصفح جميع المنتجات</div>
                </div>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-16">
              <Link href="/services">
                <div className="text-center">
                  <div className="font-semibold">الخدمات</div>
                  <div className="text-xs text-muted-foreground">تعرف على خدماتنا</div>
                </div>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-16">
              <Link href="/locations">
                <div className="text-center">
                  <div className="font-semibold">مناطق التوريد</div>
                  <div className="text-xs text-muted-foreground">المدن التي نخدمها</div>
                </div>
              </Link>
            </Button>
            <Button variant="outline" asChild className="h-16">
              <Link href="/rfq">
                <div className="text-center">
                  <div className="font-semibold">اطلب عرض سعر</div>
                  <div className="text-xs text-muted-foreground">احصل على عرض مخصص</div>
                </div>
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
