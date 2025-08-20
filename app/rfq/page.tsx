'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { useToast } from '@/components/ui/use-toast'
import { siteConfig } from '@/config/site'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { Loader2 } from 'lucide-react'

export default function RFQPage() {
  const router = useRouter()
  const { toast } = useToast()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)
    const data = {
      businessName: formData.get('businessName'),
      businessType: formData.get('businessType'),
      city: formData.get('city'),
      district: formData.get('district'),
      products: selectedProducts,
      monthlyQuantity: formData.get('monthlyQuantity'),
      deliveryFrequency: formData.get('deliveryFrequency'),
      deliveryWindow: formData.get('deliveryWindow'),
      contactName: formData.get('contactName'),
      phone: formData.get('phone'),
      email: formData.get('email'),
      whatsapp: formData.get('whatsapp'),
      notes: formData.get('notes'),
    }

    try {
      const response = await fetch('/api/rfq', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      if (response.ok) {
        toast({
          title: 'تم إرسال طلبك بنجاح',
          description: 'سيتواصل معك فريق المبيعات خلال 24 ساعة',
        })
        router.push('/')
      } else {
        throw new Error('Failed to submit')
      }
    } catch (error) {
      toast({
        title: 'حدث خطأ',
        description: 'يرجى المحاولة مرة أخرى أو التواصل معنا مباشرة',
        variant: 'destructive',
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleProduct = (productSlug: string) => {
    setSelectedProducts(prev => 
      prev.includes(productSlug)
        ? prev.filter(p => p !== productSlug)
        : [...prev, productSlug]
    )
  }

  return (
    <div className="container py-16 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">اطلب عرض سعر</h1>
        <p className="text-lg text-muted-foreground mb-6">
          املأ النموذج أدناه وسيتواصل معك فريق المبيعات خلال 24 ساعة
        </p>
        
        {/* Trust Indicators */}
        <div className="flex flex-wrap justify-center gap-6 mb-8">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <span>استجابة خلال 24 ساعة</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <span>عينات مجانية</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <span>استشارة مجانية</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 text-lg">✓</span>
            </div>
            <span>أسعار تنافسية</span>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>معلومات طلب عرض السعر</CardTitle>
          <CardDescription>
            جميع الحقول المطلوبة مشارة بعلامة *
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Business Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">معلومات المنشأة</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="businessName">اسم المنشأة *</Label>
                  <Input
                    id="businessName"
                    name="businessName"
                    required
                    placeholder="مطعم السعادة"
                  />
                </div>
                
                <div>
                  <Label htmlFor="businessType">نوع النشاط *</Label>
                  <Select name="businessType" required>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر نوع النشاط" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="restaurant">مطعم</SelectItem>
                      <SelectItem value="hotel">فندق</SelectItem>
                      <SelectItem value="catering">شركة تموين</SelectItem>
                      <SelectItem value="central-kitchen">مطبخ مركزي</SelectItem>
                      <SelectItem value="wedding-hall">قاعة أفراح</SelectItem>
                      <SelectItem value="other">أخرى</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="city">المدينة *</Label>
                  <Select name="city" required>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر المدينة" />
                    </SelectTrigger>
                    <SelectContent>
                      {siteConfig.cities.map(city => (
                        <SelectItem key={city} value={city}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="district">الحي</Label>
                  <Input
                    id="district"
                    name="district"
                    placeholder="حي العليا"
                  />
                </div>
              </div>
            </div>

            {/* Products Selection */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">الأصناف المطلوبة *</h3>
              <p className="text-sm text-muted-foreground">اختر المنتجات التي تحتاجها</p>
              
              {categories.map(category => {
                const categoryProducts = products.filter(p => p.category === category.slug)
                return (
                  <div key={category.slug} className="space-y-2">
                    <h4 className="font-medium">{category.nameAr}</h4>
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {categoryProducts.map(product => (
                        <div key={product.slug} className="flex items-center space-x-2 space-x-reverse">
                          <Checkbox
                            id={product.slug}
                            checked={selectedProducts.includes(product.slug)}
                            onCheckedChange={() => toggleProduct(product.slug)}
                          />
                          <Label
                            htmlFor={product.slug}
                            className="text-sm font-normal cursor-pointer"
                          >
                            {product.nameAr}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            {/* Quantity and Delivery */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">الكميات والتوريد</h3>
              
              <div>
                <Label htmlFor="monthlyQuantity">الكميات الشهرية التقديرية</Label>
                <Textarea
                  id="monthlyQuantity"
                  name="monthlyQuantity"
                  placeholder="مثال: دجاج 500 كيلو، لحم بقري 300 كيلو"
                  rows={3}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="deliveryFrequency">تكرار التوريد *</Label>
                  <Select name="deliveryFrequency" required>
                    <SelectTrigger>
                      <SelectValue placeholder="اختر تكرار التوريد" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="daily">يومي</SelectItem>
                      <SelectItem value="twice-weekly">مرتين أسبوعياً</SelectItem>
                      <SelectItem value="weekly">أسبوعي</SelectItem>
                      <SelectItem value="bi-weekly">كل أسبوعين</SelectItem>
                      <SelectItem value="monthly">شهري</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="deliveryWindow">نافذة الاستلام المفضلة</Label>
                  <Input
                    id="deliveryWindow"
                    name="deliveryWindow"
                    placeholder="مثال: 8-10 صباحاً"
                  />
                </div>
              </div>
            </div>

            {/* Contact Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold">معلومات التواصل</h3>
              
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contactName">اسم المسؤول *</Label>
                  <Input
                    id="contactName"
                    name="contactName"
                    required
                  />
                </div>
                
                <div>
                  <Label htmlFor="phone">رقم الهاتف *</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="email">البريد الإلكتروني</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="email@example.com"
                    dir="ltr"
                  />
                </div>
                
                <div>
                  <Label htmlFor="whatsapp">رقم واتساب</Label>
                  <Input
                    id="whatsapp"
                    name="whatsapp"
                    type="tel"
                    placeholder="05xxxxxxxx"
                    dir="ltr"
                  />
                </div>
              </div>
            </div>

            {/* Additional Notes */}
            <div>
              <Label htmlFor="notes">ملاحظات إضافية</Label>
              <Textarea
                id="notes"
                name="notes"
                placeholder="أي متطلبات خاصة أو ملاحظات على التقطيع والتعبئة"
                rows={4}
              />
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              size="lg" 
              className="w-full"
              disabled={isSubmitting || selectedProducts.length === 0}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="ms-2 h-4 w-4 animate-spin" />
                  جاري الإرسال...
                </>
              ) : (
                'إرسال طلب عرض السعر'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Contact Alternative */}
      <div className="mt-8 text-center p-6 bg-muted/30 rounded-lg">
        <p className="text-sm text-muted-foreground mb-4">
          أو يمكنك التواصل معنا مباشرة
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="outline" asChild>
            <a href={`tel:${siteConfig.phone}`}>
              اتصل بنا: {siteConfig.phone}
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer">
              واتساب
            </a>
          </Button>
        </div>
      </div>
    </div>
  )
}
