import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'
import { siteConfig } from '@/config/site'
import { products } from '@/data/products'

// For demo purposes, we'll just log the data
// In production, you would set up actual email sending
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    // Validate required fields
    if (!data.businessName || !data.businessType || !data.city || !data.contactName || !data.phone || !data.products?.length) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get product names
    const selectedProducts = data.products.map((slug: string) => {
      const product = products.find(p => p.slug === slug)
      return product?.nameAr || slug
    })

    // Format email content
    const emailContent = `
      طلب عرض سعر جديد من ${siteConfig.brand}
      
      معلومات المنشأة:
      - اسم المنشأة: ${data.businessName}
      - نوع النشاط: ${data.businessType}
      - المدينة: ${data.city}
      - الحي: ${data.district || 'غير محدد'}
      
      المنتجات المطلوبة:
      ${selectedProducts.join('\n')}
      
      الكميات والتوريد:
      - الكميات الشهرية: ${data.monthlyQuantity || 'غير محدد'}
      - تكرار التوريد: ${data.deliveryFrequency}
      - نافذة الاستلام: ${data.deliveryWindow || 'غير محدد'}
      
      معلومات التواصل:
      - اسم المسؤول: ${data.contactName}
      - الهاتف: ${data.phone}
      - البريد الإلكتروني: ${data.email || 'غير محدد'}
      - واتساب: ${data.whatsapp || 'غير محدد'}
      
      ملاحظات إضافية:
      ${data.notes || 'لا توجد ملاحظات'}
    `

    // In a real application, you would send the email here
    // For demo, we'll just log it
    console.log('RFQ Submission:', emailContent)

    // If you have SMTP configured, uncomment this:
    /*
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })

    await transporter.sendMail({
      from: process.env.SMTP_FROM || siteConfig.email,
      to: siteConfig.email,
      subject: `طلب عرض سعر جديد - ${data.businessName}`,
      text: emailContent,
    })
    */

    return NextResponse.json(
      { success: true, message: 'تم استلام طلبك بنجاح' },
      { status: 200 }
    )
  } catch (error) {
    console.error('RFQ submission error:', error)
    return NextResponse.json(
      { error: 'حدث خطأ في معالجة الطلب' },
      { status: 500 }
    )
  }
}
