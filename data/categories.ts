export type Category = {
  slug: string;
  nameAr: string;
  descriptionAr?: string;
  icon?: string;
  image?: string;
};

export const categories: Category[] = [
  { 
    slug: 'meat', 
    nameAr: 'لحوم مجمدة',
    descriptionAr: 'لحوم عالية الجودة من البرازيل والهند، مناسبة للمطاعم والفنادق',
    image: 'frozen-beef-cuts.webp'
  },
  { 
    slug: 'poultry', 
    nameAr: 'دواجن',
    descriptionAr: 'دجاج كامل وصدور دجاج من أفضل المصادر',
    image: 'frozen-chicken-breast-fillets.webp'
  },
  { 
    slug: 'frozen-veg', 
    nameAr: 'خضروات مجمدة',
    descriptionAr: 'خضروات طازجة مجمدة بأعلى معايير الجودة',
    image: 'frozen-green-peas.webp'
  },
  { 
    slug: 'shawarma', 
    nameAr: 'شاورما',
    descriptionAr: 'شاورما جاهزة للتحضير من أفضل الماركات',
    image: 'beef-shawarma.webp'
  },
  { 
    slug: 'kitchen', 
    nameAr: 'مستلزمات مطابخ',
    descriptionAr: 'مستلزمات أساسية للمطابخ التجارية',
    image: 'vegetable-frying-oil-foodservice.webp'
  },
];
