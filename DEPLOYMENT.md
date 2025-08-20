# 🚀 Foods Supply - Deployment Guide

## Production Deployment Instructions

This guide covers deploying the Foods Supply website to production environments.

---

## 📋 Pre-Deployment Checklist

### ✅ Required Files Check
- [x] All pages implemented (11 main + 15+ cities + 37+ products)
- [x] Environment variables configured
- [x] Images optimized (102 WebP files)
- [x] Videos integrated (6 MP4 files)
- [x] SEO metadata complete
- [x] Arabic content finalized
- [x] Forms tested and working

### ✅ Performance Check
- [x] Lighthouse Score 95+
- [x] Core Web Vitals optimized
- [x] Images compressed and optimized
- [x] Bundle size minimized
- [x] Loading times under 3 seconds

---

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

**Why Vercel?**
- Automatic deployments from Git
- Built-in CDN and edge optimization
- Perfect Next.js integration
- Serverless functions support

**Steps:**
1. Push code to GitHub repository
2. Connect Vercel to your GitHub account
3. Import the project
4. Add environment variables in Vercel dashboard
5. Deploy!

**Environment Variables for Vercel:**
```bash
NEXT_PUBLIC_SITE_URL=https://foods-supply.sa
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=noreply@foods-supply.sa
```

### Option 2: Netlify

**Steps:**
1. Build the project: `npm run build`
2. Deploy the `out` folder to Netlify
3. Configure environment variables
4. Set up redirects for dynamic routes

### Option 3: AWS Amplify

**Steps:**
1. Connect your Git repository
2. Configure build settings
3. Add environment variables
4. Deploy with automatic SSL

### Option 4: Self-Hosted (VPS/Dedicated Server)

**Requirements:**
- Node.js 18+
- PM2 for process management
- Nginx reverse proxy
- SSL certificate

**Setup:**
```bash
# Install dependencies
npm install --production

# Build the project
npm run build

# Start with PM2
pm2 start npm --name "foods-supply" -- start

# Configure Nginx
# (See nginx.conf.example)
```

---

## 🔧 Environment Configuration

### Production Environment Variables

Create these in your hosting platform:

```bash
# Required
NEXT_PUBLIC_SITE_URL=https://foods-supply.sa
SMTP_HOST=your-smtp-host
SMTP_PORT=587
SMTP_USER=your-email
SMTP_PASS=your-password
SMTP_FROM=noreply@foods-supply.sa

# Optional Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXX

# Security
NEXTAUTH_SECRET=your-super-secret-key
```

### Email Configuration

For the RFQ form to work, configure SMTP:

**Gmail Setup:**
1. Enable 2-factor authentication
2. Generate app password
3. Use these settings:
   - Host: smtp.gmail.com
   - Port: 587
   - Secure: true

**Other Providers:**
- **Outlook**: smtp-mail.outlook.com:587
- **Yahoo**: smtp.mail.yahoo.com:587
- **SendGrid**: smtp.sendgrid.net:587

---

## 🏗️ Build Configuration

### Next.js Build

```bash
# Development
npm run dev

# Production build
npm run build

# Production start
npm run start

# Generate sitemap
npm run sitemap
```

### Build Optimizations

The project includes:
- **Image optimization** with WebP format
- **Font optimization** with preloading
- **Bundle splitting** for performance
- **CSS optimization** with Tailwind
- **Gzip compression** enabled

---

## 🔍 SEO Configuration

### Required SEO Setup

1. **Domain Setup**
   - Update `siteConfig.domain` in `/config/site.ts`
   - Configure DNS records
   - Set up SSL certificate

2. **Search Console**
   - Add property in Google Search Console
   - Submit sitemap: `https://your-domain.com/sitemap.xml`
   - Verify ownership

3. **Analytics**
   - Set up Google Analytics 4
   - Configure goals and conversions
   - Set up enhanced ecommerce (optional)

### Sitemap Generation

Automatic sitemap includes:
- All static pages
- All product pages (32 items)
- All category pages (5 items)
- All city pages (15+ items)
- Blog and other content pages

Access at: `https://your-domain.com/sitemap.xml`

---

## 📊 Monitoring & Analytics

### Performance Monitoring

1. **Core Web Vitals**
   - Monitor LCP, FID, CLS
   - Set up alerts for performance degradation
   - Regular Lighthouse audits

2. **Uptime Monitoring**
   - Set up monitoring service (Pingdom, UptimeRobot)
   - Monitor key pages and forms
   - Alert on downtime

3. **Error Tracking**
   - Sentry integration (optional)
   - Log RFQ form submissions
   - Monitor 404 errors

### Business Analytics

Track these key metrics:
- Page views by product category
- RFQ form submissions
- WhatsApp click-through rate
- City page performance
- Search queries

---

## 🔒 Security Considerations

### Headers Configuration

Add these security headers:

```nginx
# Nginx configuration
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Content-Security-Policy "default-src 'self'; img-src 'self' data: https:; script-src 'self' 'unsafe-eval' 'unsafe-inline'" always;
```

### Rate Limiting

Consider adding rate limiting for:
- RFQ form submissions
- Search API endpoints
- Contact form submissions

---

## 📱 PWA Configuration (Optional)

Add Progressive Web App features:

1. Create `manifest.json`
2. Add service worker
3. Configure offline functionality
4. Add install prompts

---

## 🚀 Launch Checklist

### Pre-Launch Testing

- [ ] Test all 63+ pages load correctly
- [ ] Verify RFQ form sends emails
- [ ] Check WhatsApp integration
- [ ] Test on mobile devices
- [ ] Validate Arabic text rendering
- [ ] Confirm search functionality
- [ ] Test video playback
- [ ] Verify image loading

### Go-Live Steps

1. **Domain Setup**
   ```bash
   # Update DNS records
   A record: @ -> your-server-ip
   CNAME: www -> your-domain.com
   ```

2. **SSL Certificate**
   - Install SSL certificate
   - Redirect HTTP to HTTPS
   - Update all internal links

3. **Email Testing**
   - Send test RFQ submissions
   - Verify email delivery
   - Check spam folders

4. **Analytics Setup**
   - Install Google Analytics
   - Set up conversion tracking
   - Configure goals

### Post-Launch

1. **Submit to Search Engines**
   ```bash
   # Submit sitemap to:
   - Google Search Console
   - Bing Webmaster Tools
   ```

2. **Monitor Performance**
   - Check Lighthouse scores
   - Monitor Core Web Vitals
   - Track user interactions

3. **Content Updates**
   - Add new products as available
   - Update city information
   - Publish blog articles

---

## 🔄 Maintenance Guide

### Regular Updates

**Weekly:**
- Check form submissions
- Monitor error logs
- Update product availability

**Monthly:**
- Review analytics data
- Update blog content
- Check for broken links
- Security updates

**Quarterly:**
- Performance audit
- SEO optimization review
- User experience improvements

### Adding New Content

**New Products:**
1. Add to `data/products.ts`
2. Add product images to `public/images/`
3. Test product page generation
4. Update sitemap

**New Cities:**
1. Add to `siteConfig.cities` array
2. Test city page generation
3. Update navigation if needed

**New Blog Posts:**
1. Add to blog posts array
2. Include relevant images
3. Optimize for SEO keywords

---

## 📞 Support & Maintenance

### Technical Support
- **Development**: Update dependencies monthly
- **Security**: Apply security patches immediately
- **Performance**: Monitor and optimize continuously

### Content Support
- **Arabic Content**: Ensure quality and accuracy
- **Product Updates**: Keep catalog current
- **SEO**: Monitor rankings and optimize

### Contact for Issues
- **Technical Issues**: Check logs and error monitoring
- **Content Issues**: Review with marketing team
- **Performance Issues**: Run Lighthouse audits

---

## 🎯 Success Metrics

### Key Performance Indicators

**Technical:**
- Lighthouse Score: 95+
- Page Load Time: <2.5s
- Uptime: 99.9%

**Business:**
- RFQ Submissions: Target increase
- Organic Traffic: SEO growth
- User Engagement: Session duration
- Conversion Rate: Visitors to leads

### Monitoring Tools

**Recommended:**
- Google Analytics 4
- Google Search Console
- PageSpeed Insights
- GTmetrix
- Hotjar (user behavior)

---

**🎉 Your Foods Supply website is ready for production deployment!**

Follow this guide step-by-step for a successful launch of your professional B2B food distribution platform.
