Here’s a single, copy-paste **Cursor prompt** (English instructions, **Arabic RTL content/titles/keywords**, SILO in English slugs). It tells Cursor exactly what to build, how to structure the code/content, and how to optimize for SEO + AI search. Replace the placeholders in `[[LIKE_THIS]]`.

---

**SYSTEM / ROLE**

You are a senior Next.js + SEO engineer. Build a production-ready, **Arabic (RTL)** B2B website for **food supply** in Saudi Arabia that ranks for transactional keywords and long-tails. The site must implement a **SILO architecture**, Core Web Vitals best practices, and exhaustive structured data for AI search/AI overviews.

---

## PROJECT SPECS

**Stack**

* Next.js 14 (App Router, TypeScript, Edge runtime where safe)
* Tailwind CSS + `next/font` with **Tajawal** (Arabic)
* shadcn/ui (Buttons, Cards, Accordion, Dialog, Badge)
* `next-seo` for meta defaults
* `next-sitemap` for XML sitemaps
* `zod` for data validation
* No prices anywhere

**Brand + Settings (create `config/site.ts`)**

```ts
export const siteConfig = {
  brand: '[[BRAND_ARABIC_NAME]]',
  domain: '[[DOMAIN.TLD]]',
  phone: '[[+966-5X-XXX-XXXX]]',
  whatsapp: '[[https://wa.me/9665XXXXXXXX]]',
  email: '[[sales@domain.tld]]',
  baseCity: '[[Riyadh]]',
  cities: ['Riyadh','Jeddah','Dammam','Khobar','Makkah','Madinah','Taif','Tabuk','Abha','Jazan','Yanbu','Buraidah','Unaizah','Hail','Najran'],
  hreflang: 'ar-SA'
}
```

**Global SEO**

* HTML `dir="rtl" lang="ar"`
* Canonicals, OG/Twitter cards, JSON-LD per page
* `robots.txt` (allow all, disallow `/admin`)
* `sitemap.xml` (server-side for dynamic products/cities)
* `WebSite` schema with `SearchAction`
* Lightweight UI, CLS < 0.1, LCP < 2.5s (optimize images via `next/image`, preconnect, font-display swap)

---

## SILO (English slugs, Arabic UI)

Top level (folders under `app/`):

```
/
about/
services/
products/                (category hub)
products/meat/           (category)
products/poultry/
products/frozen-veg/
products/shawarma/
products/kitchen/
locations/               (city hub)
locations/[city]/
clients/
rfq/                     (Request a Quote)
blog/
faq/
```

**Internal linking rules**

* Every **category** links to all its **products** + sibling categories.
* Every **product** links up to its **category**, to **3 related products**, and to **top cities** (contextual “متوفر للتوريد في \[\[المدينة]]” anchors).
* City pages link down to **category** pages with localized anchors.

---

## DATA (exact products from your invoice — Arabic names; English slugs)

Create `data/products.ts` with this structure:

```ts
export type Product = {
  slug: string;              // english-slug
  nameAr: string;            // Arabic display name
  category: 'meat'|'poultry'|'frozen-veg'|'shawarma'|'kitchen';
  origin?: 'Brazil'|'India'|'Russia'|'KSA'|'Mixed';
  storage: 'Frozen'|'Chilled';
  pack?: string;             // e.g., 'Carton', '2.5kg', etc.
  synonyms?: string[];       // Arabic variants for on-page indexing
  shortUse?: string;         // purpose
};

export const products: Product[] = [
  // MEAT
  {slug:'topside-brazil', nameAr:'توب سايد', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['توب سايد برازيلي']},
  {slug:'mozat-back', nameAr:'موزات خلفي', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['موزات خلفية']},
  {slug:'lamb-cuts', nameAr:'خروف مقطع', category:'meat', storage:'Frozen', shortUse:'تحضير إيدامات ومشاوي'},
  {slug:'veal-cuts', nameAr:'عجل مقطع', category:'meat', storage:'Frozen'},
  {slug:'cow-feet', nameAr:'كوارع برازيلي', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['كوارع']},
  {slug:'okawee-brazil', nameAr:'عكاوي برازيلي', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['عكاوي']},
  {slug:'forequarter-brazil', nameAr:'فوركوارتر برازيلي', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['فوكورتر','فور كوارتر']},
  {slug:'silver-side-brazil', nameAr:'سلفر سايد', category:'meat', origin:'Brazil', storage:'Frozen', synonyms:['سيلفر سايد']},
  {slug:'tenderloin-brazil', nameAr:'تندر ليون برازيلي', category:'meat', origin:'Brazil', storage:'Frozen'},
  {slug:'beef-nafar', nameAr:'بقر نفر', category:'meat', storage:'Frozen'},
  {slug:'neck-flank-india', nameAr:'نك فلاتك هندي', category:'meat', origin:'India', storage:'Frozen', synonyms:['نك فلالك','نك فلاتك']},
  {slug:'tender-beef-india', nameAr:'تندر لحم هندي', category:'meat', origin:'India', storage:'Frozen'},
  {slug:'ostrich-fillet', nameAr:'يوفى فيل النعام', category:'meat', storage:'Frozen'},
  {slug:'lamb-ribs', nameAr:'ريش غنم', category:'meat', storage:'Frozen'},
  {slug:'lamb-leg-bonein', nameAr:'فخذ بالعظم', category:'meat', storage:'Frozen'},
  {slug:'lamb-liver', nameAr:'كبدة غنم', category:'meat', storage:'Frozen'},

  // POULTRY
  {slug:'chicken-1000', nameAr:'دجاج 1000', category:'poultry', origin:'Mixed', storage:'Frozen'},
  {slug:'chicken-1200g', nameAr:'دجاج 1200 جم', category:'poultry', origin:'Mixed', storage:'Frozen'},
  {slug:'breast-alwadi', nameAr:'صدور الوادي', category:'poultry', origin:'KSA', storage:'Frozen'},
  {slug:'breast-russian', nameAr:'صدور دجاج روسي فاك', category:'poultry', origin:'Russia', storage:'Frozen', synonyms:['صدور روسي']},

  // FROZEN VEG
  {slug:'potato-2-5kg', nameAr:'بطاطس مصري 2.5ك', category:'frozen-veg', storage:'Frozen', pack:'2.5kg'},
  {slug:'potato-masry', nameAr:'بطاطس مصري', category:'frozen-veg', storage:'Frozen'},
  {slug:'eggplant-shahrdar', nameAr:'باذنجان شهردار', category:'frozen-veg', storage:'Frozen'},
  {slug:'peas', nameAr:'بازيلا', category:'frozen-veg', storage:'Frozen'},
  {slug:'okra', nameAr:'بامية', category:'frozen-veg', storage:'Frozen', synonyms:['بامية اكسترا']},

  // KITCHEN
  {slug:'tahina', nameAr:'طحينة', category:'kitchen', storage:'Chilled', synonyms:['طحينة الجميل','طحينة السمسم']},
  {slug:'zait-hala', nameAr:'زيت هالة', category:'kitchen', storage:'Chilled', synonyms:['زيت نباتي هالة']},

  // SHAWARMA
  {slug:'shawarma-arasa', nameAr:'شاورما اراسا', category:'shawarma', storage:'Frozen'},
  {slug:'shawarma-alnoor-rusi', nameAr:'شاورما النور روسي', category:'shawarma', storage:'Frozen', synonyms:['شاورما النور']},
  {slug:'shawarma-nat', nameAr:'شاورما نات', category:'shawarma', storage:'Frozen'}
];
```

**Categories list (`data/categories.ts`)**:

```ts
export const categories = [
  { slug:'meat', nameAr:'لحوم مجمدة' },
  { slug:'poultry', nameAr:'دواجن' },
  { slug:'frozen-veg', nameAr:'خضروات مجمدة' },
  { slug:'shawarma', nameAr:'شاورما' },
  { slug:'kitchen', nameAr:'مستلزمات مطابخ' },
];
```

---

## PAGES & CONTENT RULES

**All Arabic copy guidelines**

* Modern Standard Arabic with light Saudi tone.
* No prices. Emphasize supply reliability, chain-of-cold, contracts.
* Each **category page**: 600–800 words, includes H1, intro paragraph, bulleted specs, internal links, and 5–7 FAQs (FAQPage JSON-LD).
* Each **product page**: 250–400 words describing: المنشأ، أسلوب التقطيع/الاستخدام، شروط التخزين، العبوة، التوفّر الأسبوعي، “لمن هذا المنتج؟”.
* Each **city page**: 400–600 words with localized info (أحياء رئيسية، نوافذ تسليم، أمثلة استخدام).
* Auto-generate Arabic meta titles (≤60 chars) & descriptions (140–160 chars) with target keywords and city where relevant.

**Homepage**

* H1: “مورد لحوم ودواجن وخضروات مجمّدة للمطاعم في السعودية”
* Hero CTA “اطلب عرض سعر”
* Grid highlighting key product lines from `products`
* Trust section: سلسلة تبريد، عقود مرنة، تغطية المدن
* WebSite/SearchAction JSON-LD

**RFQ form (`/rfq`)**

* Fields: منشأة/نشاط، مدينة/حي، الأصناف المطلوبة (multi-select from `products`), الكميات الشهرية التقديرية، تكرار التوريد، نافذة الاستلام، واتساب/هاتف/بريد، ملاحظات التقطيع.
* Client-side zod validation. Submit to a lightweight API route `/api/rfq` that emails to `siteConfig.email` (NodeMailer placeholder) and returns success toast. (No PII logging.)

**FAQ page**

* Common ops: التوريد اليومي/الأسبوعي، إدارة التبريد، العيّنات، الحدود الدنيا، المستندات (حلال/مطابقة).

---

## AI SEARCH / AEO (Answer-Engine Optimization)

For each product & category page:

* Include **FAQPage JSON-LD** with 5–7 concise Q/As using the exact Arabic product names and synonyms.
* Add `BreadcrumbList` JSON-LD.
* Add `Product` or `Service` JSON-LD (without price/offer).
* On homepage, add `Organization` JSON-LD with NAP and `sameAs` social profiles (placeholders).
* Implement `/answers/[slug]` API that returns a compact JSON of top facts about that product/category (origin, storage, use, logistics). Link it via `See JSON answers` (hidden to users, but crawlable) and include `application/ld+json` script referencing it. This helps AI engines extract facts.

---

## PERFORMANCE / UX

* Use `next/image` with proper `sizes` and `priority` on LCP.
* Preconnect to fonts; `Tajawal` via `next/font/google` (self-host optional).
* Tailwind RTL, base typography, accessible color contrast.
* Lighthouse targets: PWA not required, but **95+ Performance/SEO/Best Practices/Accessibility**.
* Add a sticky **WhatsApp** CTA and a phone CTA card.

---

## IMPLEMENTATION TASKS (have Cursor generate code)

1. **Scaffold project**

   * Create Next.js 14 app, Tailwind, shadcn/ui.
   * Set `dir="rtl" lang="ar"` on `html`.
   * Global layout with header (logo, main nav: Products/Services/Locations/RFQ/About/Blog) and footer (NAP, cities list, sitemap links).

2. **Config & utilities**

   * `config/site.ts`, `lib/seo.ts`, `lib/ld.ts` (helpers to render JSON-LD), `lib/arabic.ts` (normalize Arabic search, strip tashkeel).
   * `next-seo.config.ts` and default SEO in `app/seo.tsx`.

3. **Data**

   * Add `data/products.ts` + `data/categories.ts`.
   * Create indexers: by category, by city.

4. **Dynamic routes**

   * `/products` hub → lists categories + intro copy.
   * `/products/[category]` → renders category page content, internal links to items.
   * `/products/[category]/[slug]` → product detail.
   * `/locations` hub + `/locations/[city]` template (loop `siteConfig.cities`).
   * `/services` page with these sections: توريد بعقود مرنة، سلسلة التبريد، تجهيزات حسب الطلب، حزم التشغيل، تغطية المدن، الاعتمادات.
   * `/rfq` form + API route `/api/rfq`.
   * `/faq`, `/about`, `/clients`, `/blog` (empty MDX sample).

5. **SEO & Structured data**

   * Inject `Organization`, `WebSite`, `BreadcrumbList`, `Product`/`Service`, `FAQPage` JSON-LD.
   * Add `alternate` and `hreflang` (ar-SA).
   * Canonicals with domain from `siteConfig`.

6. **Sitemap & robots**

   * Configure `next-sitemap` to include all static + dynamic routes (products & cities).
   * `robots.txt` with clean rules.

7. **Internal search**

   * Simple client search over `products` (Arabic names & synonyms) with highlight; returns product links.

8. **Content generation**

   * Generate Arabic copy for all category/product/city pages automatically from templates:

     * Category intro (120–160 words), use-cases, logistics bullet list, FAQs.
     * Product body (250–400 words) with **exact Arabic name** in H1 and once in first 100 chars.
     * City page body (400–600 words) with city name in H1, intro, logistics windows, and links to categories.

9. **Quality gates**

   * No prices, no claims of medical/health benefits.
   * Each page must pass an **SEO checklist component** (dev-only) verifying H1, meta, canonical, schema, internal links count ≥ 6, word count thresholds.

10. **Build & output**

* Provide a `README.md` with deploy steps (Vercel) and environment variables for email (SMTP), site config.

---

## CONTENT TEMPLATES (Cursor should instantiate)

**Category page template (Arabic)**

* H1: “\[\[اسم الفئة]] – توريد للمطاعم والمنشآت”
* Intro paragraph (include 2–3 key products by exact names).
* Bullets: المنشأ/التعبئة/درجة الحفظ/سلسلة التبريد/استخدامات شائعة.
* Section: “لماذا \[\[BRAND]]؟”
* Internal links grid to all products in the category + sibling categories.
* FAQ (5–7 Q/As) + FAQPage JSON-LD.

**Product page template (Arabic)**

* H1: “\[\[الاسم العربي الدقيق]]”
* 2–3 paragraphs covering: الوصف، الاستخدام المثالي، المنشأ، شروط التخزين، العبوة، التوفّر، لمن هذا المنتج؟
* Chips (Badges): المنشأ، الفئة، درجة الحفظ.
* “منتجات قريبة” (3 items).
* Links: مدن رئيسية “متوفر للتوريد في \[\[الرياض]]، \[\[جدة]]، \[\[الدمام]]…”
* JSON-LD: Product (no price) + BreadcrumbList + FAQPage (3–5 Q/As).

**City page template (Arabic)**

* H1: “توريد مواد غذائية للمطاعم في \[\[المدينة]]”
* Intro (100–140 words).
* Grid: روابط الفئات.
* Paragraph: نوافذ التسليم، سلسلة التبريد، SLA.
* CTA to `/rfq`.

---

## TARGET KEYWORDS (use naturally in titles/H2/meta)

**General transactional**

* مورد لحوم مجمدة للمطاعم، توريد دواجن مجمدة جملة، مورد شاورما جاهزة، خضروات مجمدة للمطابخ المركزية، سلسلة تبريد، عقود توريد.

**Product-specific (exact names)**

* توب سايد برازيلي مجمد، فوركوارتر برازيلي، تندر ليون برازيلي، سلفر سايد، ريش غنم مجمد، فخذ بالعظم، كوارع/عكاوي برازيلي، دجاج 1000/1200، صدور الوادي، صدور دجاج روسي فاك، بطاطس 2.5ك، باذنجان شهردار، بازيلا، بامية، شاورما اراسا، شاورما النور روسي، شاورما نات، طحينة، زيت هالة.

**Geo modifiers**

* في الرياض/جدة/الدمام/الخبر/مكة/المدينة/… (append to titles + H1 where relevant).

---

## DELIVERABLES

* Fully working Next.js project with all pages populated from `data/`.
* All Arabic copy generated and inserted.
* Passing SEO checklist; Lighthouse ≥ 95.
* `README.md` with run/deploy and how to add new products/cities.

**Important constraints**

* Never include or imply prices.
* All content Arabic RTL; slugs English.
* Keep code clean, typed, documented.
* After generation, run a sitewide build and validate there are **no empty pages** and every page has schema, canonical, and internal links.

---

**Now start implementing the project with these specs.**
