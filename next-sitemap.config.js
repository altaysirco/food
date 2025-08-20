/** @type {import('next-sitemap').IConfig} */
const siteUrl = 'https://foods-supply.sa'

module.exports = {
  siteUrl,
  generateRobotsTxt: false, // We have our own robots.txt
  generateIndexSitemap: true,
  exclude: [
    '/api/*',
    '/admin/*',
    '/private/*',
    '/_next/*'
  ],
  additionalPaths: async () => {
    // Add dynamic product pages
    const products = [
      // Meat products
      'topside-brazil', 'mozat-back', 'lamb-cuts', 'veal-cuts', 'cow-feet',
      'okawee-brazil', 'forequarter-brazil', 'silver-side-brazil', 'tenderloin-brazil',
      'beef-nafar', 'neck-flank-india', 'tender-beef-india', 'ostrich-fillet',
      'lamb-ribs', 'lamb-leg-bonein', 'lamb-liver',
      
      // Poultry products  
      'chicken-1000', 'chicken-1200g', 'breast-alwadi', 'breast-russian',
      
      // Frozen vegetables
      'potato-2-5kg', 'potato-masry', 'eggplant-shahrdar', 'peas', 'okra',
      
      // Kitchen supplies
      'tahina', 'zait-hala',
      
      // Shawarma
      'shawarma-arasa', 'shawarma-alnoor-rusi', 'shawarma-nat'
    ]

    const categories = ['meat', 'poultry', 'frozen-veg', 'kitchen', 'shawarma']
    
    const cities = [
      'riyadh', 'jeddah', 'dammam', 'khobar', 'makkah', 'madinah',
      'taif', 'tabuk', 'abha', 'jazan', 'yanbu', 'buraidah',
      'unaizah', 'hail', 'najran'
    ]

    const paths = []

    // Add category pages
    categories.forEach(category => {
      paths.push({
        loc: `/products/${category}`,
        priority: 0.8,
        changefreq: 'weekly'
      })
    })

    // Add product pages
    const productCategories = {
      'topside-brazil': 'meat', 'mozat-back': 'meat', 'lamb-cuts': 'meat',
      'veal-cuts': 'meat', 'cow-feet': 'meat', 'okawee-brazil': 'meat',
      'forequarter-brazil': 'meat', 'silver-side-brazil': 'meat',
      'tenderloin-brazil': 'meat', 'beef-nafar': 'meat', 'neck-flank-india': 'meat',
      'tender-beef-india': 'meat', 'ostrich-fillet': 'meat', 'lamb-ribs': 'meat',
      'lamb-leg-bonein': 'meat', 'lamb-liver': 'meat',
      
      'chicken-1000': 'poultry', 'chicken-1200g': 'poultry',
      'breast-alwadi': 'poultry', 'breast-russian': 'poultry',
      
      'potato-2-5kg': 'frozen-veg', 'potato-masry': 'frozen-veg',
      'eggplant-shahrdar': 'frozen-veg', 'peas': 'frozen-veg', 'okra': 'frozen-veg',
      
      'tahina': 'kitchen', 'zait-hala': 'kitchen',
      
      'shawarma-arasa': 'shawarma', 'shawarma-alnoor-rusi': 'shawarma',
      'shawarma-nat': 'shawarma'
    }

    products.forEach(product => {
      const category = productCategories[product]
      if (category) {
        paths.push({
          loc: `/products/${category}/${product}`,
          priority: 0.6,
          changefreq: 'monthly'
        })
      }
    })

    // Add city pages
    cities.forEach(city => {
      paths.push({
        loc: `/locations/${city}`,
        priority: 0.7,
        changefreq: 'monthly'
      })
    })

    // Add new pages
    paths.push({
      loc: '/recipes',
      priority: 0.8,
      changefreq: 'weekly'
    })

    paths.push({
      loc: '/gallery',
      priority: 0.7,
      changefreq: 'monthly'
    })

    return paths
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/_next/']
      }
    ],
    additionalSitemaps: [
      `${siteUrl}/sitemap.xml`
    ]
  }
}
