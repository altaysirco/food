import { DefaultSeoProps } from 'next-seo'
import { siteConfig } from '@/config/site'

const config: DefaultSeoProps = {
  titleTemplate: siteConfig.titleTemplate,
  defaultTitle: siteConfig.defaultTitle,
  description: siteConfig.defaultDescription,
  
  // Site verification
  dangerouslySetAllPagesToNoIndex: false,
  dangerouslySetAllPagesToNoFollow: false,
  
  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'ar_SA',
    url: `https://${siteConfig.domain}`,
    siteName: siteConfig.brand,
    title: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    images: [
      {
        url: `https://${siteConfig.domain}/og-image.jpg`,
        width: 1200,
        height: 630,
        alt: siteConfig.brand,
        type: 'image/jpeg',
      },
      {
        url: `https://${siteConfig.domain}/og-image-square.jpg`,
        width: 800,
        height: 800,
        alt: `${siteConfig.brand} - Square Logo`,
        type: 'image/jpeg',
      },
    ],
  },
  
  // Twitter
  twitter: {
    handle: '@foodssupply',
    site: '@foodssupply',
    cardType: 'summary_large_image',
  },
  
  // Additional meta tags
  additionalMetaTags: [
    {
      name: 'viewport',
      content: 'width=device-width, initial-scale=1.0',
    },
    {
      name: 'format-detection',
      content: 'telephone=no',
    },
    {
      name: 'theme-color',
      content: '#16a34a',
    },
    {
      name: 'apple-mobile-web-app-capable',
      content: 'yes',
    },
    {
      name: 'apple-mobile-web-app-status-bar-style',
      content: 'default',
    },
    {
      name: 'apple-mobile-web-app-title',
      content: siteConfig.brand,
    },
    {
      name: 'application-name',
      content: siteConfig.brand,
    },
    {
      name: 'msapplication-TileColor',
      content: '#16a34a',
    },
    {
      name: 'msapplication-config',
      content: '/browserconfig.xml',
    },
    {
      name: 'keywords',
      content: 'مورد لحوم مجمدة,توريد دواجن,خضروات مجمدة,توريد مطاعم,سلسلة تبريد,لحوم برازيلي,دجاج مجمد,شاورما جاهزة,فودز سبلاي,السعودية',
    },
    {
      name: 'author',
      content: siteConfig.brand,
    },
    {
      name: 'creator',
      content: siteConfig.brand,
    },
    {
      name: 'publisher',
      content: siteConfig.brand,
    },
    {
      name: 'robots',
      content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
    },
    {
      name: 'googlebot',
      content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
    },
    {
      name: 'bingbot',
      content: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
    },
  ],
  
  // Additional link tags
  additionalLinkTags: [
    {
      rel: 'icon',
      href: '/favicon.ico',
    },
    {
      rel: 'apple-touch-icon',
      href: '/apple-touch-icon.png',
      sizes: '180x180',
    },
    {
      rel: 'manifest',
      href: '/site.webmanifest',
    },
    {
      rel: 'mask-icon',
      href: '/safari-pinned-tab.svg',
      color: '#16a34a',
    },
    {
      rel: 'shortcut icon',
      href: '/favicon.ico',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.googleapis.com',
    },
    {
      rel: 'preconnect',
      href: 'https://fonts.gstatic.com',
      crossOrigin: 'anonymous',
    },
    {
      rel: 'dns-prefetch',
      href: 'https://www.google-analytics.com',
    },
    {
      rel: 'dns-prefetch', 
      href: 'https://fonts.googleapis.com',
    },
  ],
  
  // Language alternates
  languageAlternates: [
    {
      hrefLang: 'ar-SA',
      href: `https://${siteConfig.domain}`,
    },
    {
      hrefLang: 'x-default',
      href: `https://${siteConfig.domain}`,
    },
  ],
  
  // Canonical
  canonical: `https://${siteConfig.domain}`,
}

export default config
