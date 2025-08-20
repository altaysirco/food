export type Product = {
  slug: string;              // english-slug
  nameAr: string;            // Arabic display name
  category: 'meat' | 'poultry' | 'frozen-veg' | 'shawarma' | 'kitchen';
  origin?: 'Brazil' | 'India' | 'Russia' | 'KSA' | 'Mixed';
  storage: 'Frozen' | 'Chilled';
  pack?: string;             // e.g., 'Carton', '2.5kg', etc.
  synonyms?: string[];       // Arabic variants for on-page indexing
  shortUse?: string;         // purpose
  image?: string;            // image filename from public/images
};

export const products: Product[] = [
  // MEAT
  { slug: 'topside-brazil', nameAr: 'توب سايد', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['توب سايد برازيلي'], image: 'frozen-beef-silverside-brazil.webp' },
  { slug: 'mozat-back', nameAr: 'موزات خلفي', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['موزات خلفية'], image: 'frozen-beef-shank-hind.webp' },
  { slug: 'lamb-cuts', nameAr: 'خروف مقطع', category: 'meat', storage: 'Frozen', shortUse: 'تحضير إيدامات ومشاوي', image: 'frozen-lamb-cuts-assortment.webp' },
  { slug: 'veal-cuts', nameAr: 'عجل مقطع', category: 'meat', storage: 'Frozen', image: 'frozen-veal-cuts.webp' },
  { slug: 'cow-feet', nameAr: 'كوارع برازيلي', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['كوارع'], image: 'frozen-cow-feet-trotters-brazil.webp' },
  { slug: 'okawee-brazil', nameAr: 'عكاوي برازيلي', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['عكاوي'], image: 'beef-oxtail-brazil.webp' },
  { slug: 'forequarter-brazil', nameAr: 'فوركوارتر برازيلي', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['فوكورتر', 'فور كوارتر'], image: 'frozen-beef-cuts.webp' },
  { slug: 'silver-side-brazil', nameAr: 'سلفر سايد', category: 'meat', origin: 'Brazil', storage: 'Frozen', synonyms: ['سيلفر سايد'], image: 'frozen-beef-silverside.webp' },
  { slug: 'tenderloin-brazil', nameAr: 'تندر ليون برازيلي', category: 'meat', origin: 'Brazil', storage: 'Frozen', image: 'frozen-beef-tenderloin-brazil.webp' },
  { slug: 'beef-nafar', nameAr: 'بقر نفر', category: 'meat', storage: 'Frozen', image: 'frozen-beef.webp' },
  { slug: 'neck-flank-india', nameAr: 'نك فلاتك هندي', category: 'meat', origin: 'India', storage: 'Frozen', synonyms: ['نك فلالك', 'نك فلاتك'], image: 'frozen-beef-tender-india.webp' },
  { slug: 'tender-beef-india', nameAr: 'تندر لحم هندي', category: 'meat', origin: 'India', storage: 'Frozen', image: 'frozen-beef-tender-india.webp' },
  { slug: 'ostrich-fillet', nameAr: 'يوفى فيل النعام', category: 'meat', storage: 'Frozen', image: 'frozen-ostrich-fillet.webp' },
  { slug: 'lamb-ribs', nameAr: 'ريش غنم', category: 'meat', storage: 'Frozen', image: 'frozen-lamb-ribs.webp' },
  { slug: 'lamb-leg-bonein', nameAr: 'فخذ بالعظم', category: 'meat', storage: 'Frozen', image: 'frozen-lamb-leg-bone-in.webp' },
  { slug: 'lamb-liver', nameAr: 'كبدة غنم', category: 'meat', storage: 'Frozen', image: 'frozen-lamb-liver.webp' },

  // POULTRY
  { slug: 'chicken-1000', nameAr: 'دجاج 1000', category: 'poultry', origin: 'Mixed', storage: 'Frozen', image: 'frozen-whole-chicken.webp' },
  { slug: 'chicken-1200g', nameAr: 'دجاج 1200 جم', category: 'poultry', origin: 'Mixed', storage: 'Frozen', image: 'frozen-whole-chicken.webp' },
  { slug: 'breast-alwadi', nameAr: 'صدور الوادي', category: 'poultry', origin: 'KSA', storage: 'Frozen', image: 'frozen-chicken-breast-fillets.webp' },
  { slug: 'breast-russian', nameAr: 'صدور دجاج روسي فاك', category: 'poultry', origin: 'Russia', storage: 'Frozen', synonyms: ['صدور روسي'], image: 'frozen-chicken-breast-russia.webp' },

  // FROZEN VEG
  { slug: 'potato-2-5kg', nameAr: 'بطاطس مصري 2.5ك', category: 'frozen-veg', storage: 'Frozen', pack: '2.5kg', image: 'frozen-french-fries-2-5kg-foodservice.webp' },
  { slug: 'potato-masry', nameAr: 'بطاطس مصري', category: 'frozen-veg', storage: 'Frozen', image: 'frozen-potatoes.webp' },
  { slug: 'eggplant-shahrdar', nameAr: 'باذنجان شهردار', category: 'frozen-veg', storage: 'Frozen', image: 'frozen-eggplant-slices.webp' },
  { slug: 'peas', nameAr: 'بازيلا', category: 'frozen-veg', storage: 'Frozen', image: 'frozen-green-peas.webp' },
  { slug: 'okra', nameAr: 'بامية', category: 'frozen-veg', storage: 'Frozen', synonyms: ['بامية اكسترا'], image: 'frozen-okra-whole.webp' },

  // KITCHEN
  { slug: 'tahina', nameAr: 'طحينة', category: 'kitchen', storage: 'Chilled', synonyms: ['طحينة الجميل', 'طحينة السمسم'], image: 'sesame-tahini-jar-premium.webp' },
  { slug: 'zait-hala', nameAr: 'زيت هالة', category: 'kitchen', storage: 'Chilled', synonyms: ['زيت نباتي هالة'], image: 'vegetable-frying-oil-foodservice.webp' },

  // SHAWARMA
  { slug: 'shawarma-arasa', nameAr: 'شاورما اراسا', category: 'shawarma', storage: 'Frozen', image: 'frozen-beef-shawarma.webp' },
  { slug: 'shawarma-alnoor-rusi', nameAr: 'شاورما النور روسي', category: 'shawarma', storage: 'Frozen', synonyms: ['شاورما النور'], image: 'frozen-chicken-shawarma-cone-skewer.webp' },
  { slug: 'shawarma-nat', nameAr: 'شاورما نات', category: 'shawarma', storage: 'Frozen', image: 'beef-shawarma.webp' }
];
