import Link from 'next/link'
import { siteConfig } from '@/config/site'
import { categories } from '@/data/categories'
import { getCitySlug } from '@/lib/city-helpers'
import { Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t">
      <div className="container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4">{siteConfig.brand}</h3>
            <p className="text-sm text-muted-foreground mb-4">
              مورد موثوق للحوم والدواجن المجمدة وخضروات مجمدة للمطاعم والفنادق في السعودية.
            </p>
            <div className="space-y-2">
              <a
                href={`tel:${siteConfig.phone}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Phone className="h-4 w-4" />
                <span dir="ltr">{siteConfig.phone}</span>
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
              >
                <Mail className="h-4 w-4" />
                <span dir="ltr">{siteConfig.email}</span>
              </a>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>{siteConfig.baseCity}, السعودية</span>
              </div>
            </div>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="font-bold text-lg mb-4">المنتجات</h3>
            <ul className="space-y-2">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/products/${category.slug}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {category.nameAr}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cities */}
          <div>
            <h3 className="font-bold text-lg mb-4">مدن التوريد</h3>
            <ul className="space-y-2">
              {siteConfig.cities.slice(0, 8).map((city) => (
                <li key={city}>
                  <Link
                    href={`/locations/${getCitySlug(city)}`}
                    className="text-sm text-muted-foreground hover:text-foreground"
                  >
                    {city}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/locations"
                  className="text-sm text-primary hover:underline"
                >
                  عرض جميع المدن
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">روابط سريعة</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  من نحن
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  خدماتنا
                </Link>
              </li>
              <li>
                <Link
                  href="/clients"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  عملاؤنا
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  معرض الصور
                </Link>
              </li>
              <li>
                <Link
                  href="/recipes"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  الوصفات
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  المدونة
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  الأسئلة الشائعة
                </Link>
              </li>
              <li>
                <Link
                  href="/rfq"
                  className="text-sm text-primary hover:underline font-medium"
                >
                  اطلب عرض سعر
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {siteConfig.brand}. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  )
}
