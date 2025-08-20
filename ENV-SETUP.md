# 🔧 Environment Variables Setup

## Required Environment Variables

Create a `.env.local` file in the root directory with these variables:

```bash
# Site Configuration
NEXT_PUBLIC_SITE_URL=https://foods-supply.sa
NEXT_PUBLIC_API_URL=https://api.foods-supply.sa

# Email Configuration (for RFQ form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@foods-supply.sa

# Analytics (optional)
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# WhatsApp Configuration
NEXT_PUBLIC_WHATSAPP_NUMBER=966501234567
NEXT_PUBLIC_WHATSAPP_MESSAGE=مرحباً، أريد الاستفسار عن منتجاتكم

# Business Information
NEXT_PUBLIC_BUSINESS_PHONE=+966-50-123-4567
NEXT_PUBLIC_BUSINESS_EMAIL=sales@foods-supply.sa
NEXT_PUBLIC_BUSINESS_ADDRESS=الرياض، المملكة العربية السعودية
```

## Setup Instructions

1. Copy the variables above to `.env.local`
2. Replace placeholder values with your actual credentials
3. Restart the development server: `npm run dev`
4. For production, set these in your hosting platform (Vercel, Netlify, etc.)

## Required for Production

- SMTP credentials for email functionality
- Google Analytics ID for tracking
- Actual domain and contact information
