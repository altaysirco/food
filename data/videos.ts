export interface ProductVideo {
  slug: string
  filename: string
  title: string
  description: string
}

export const productVideos: ProductVideo[] = [
  {
    slug: 'beef-shawarma',
    filename: 'beef-shawarma.mp4',
    title: 'شاورما اللحم - عرض المنتج',
    description: 'شاهد جودة شاورما اللحم وطريقة التحضير المثلى'
  },
  {
    slug: 'chicken-shawarma-cone',
    filename: 'chicken-shawarma-cone.mp4', 
    title: 'شاورما الدجاج - المخروط والسيخ',
    description: 'عرض لشاورما الدجاج على المخروط والسيخ جاهزة للشوي'
  },
  {
    slug: 'eggplant-slices',
    filename: 'eggplant-slices.mp4',
    title: 'شرائح الباذنجان المجمدة',
    description: 'باذنجان مقطع شرائح مجمد جاهز للاستخدام الفوري'
  },
  {
    slug: 'french-fries',
    filename: 'french-fries.mp4',
    title: 'البطاطس المجمدة - فرنش فرايز',
    description: 'بطاطس مجمدة عالية الجودة مناسبة للقلي'
  },
  {
    slug: 'green-peas',
    filename: 'green-peas.mp4',
    title: 'البازلاء الخضراء المجمدة',
    description: 'بازلاء خضراء طازجة مجمدة محتفظة بالقيمة الغذائية'
  },
  {
    slug: 'vegetable-frying-oil',
    filename: 'vegetable-frying-oil-foodservice.mp4',
    title: 'زيت القلي النباتي للمطاعم',
    description: 'زيت قلي عالي الجودة مناسب للاستخدام التجاري'
  }
]

export function getVideoBySlug(slug: string): ProductVideo | undefined {
  return productVideos.find(video => video.slug === slug)
}

export function getVideosByCategory(category: string): ProductVideo[] {
  const { products } = require('./products')
  const categoryProducts = products.filter((p: any) => p.category === category)
  return productVideos.filter(video => 
    categoryProducts.some((product: any) => 
      product.nameAr.toLowerCase().includes(video.slug.replace('-', ' ')) ||
      video.slug.includes(product.slug)
    )
  )
}
