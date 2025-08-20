"use client"

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  Menu, 
  X, 
  Phone, 
  Sparkles,
  Home,
  Package,
  Truck,
  MapPin,
  Camera,
  ChefHat,
  Users,
  Info,
  BookOpen,
  MessageCircle,
  Award,
  CheckCircle,
  Snowflake,
  Shield,
  Clock,
  Star,
  Utensils,
  Coffee,
  Beef
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/config/site'
import { cn } from '@/lib/utils'
import SearchComponent from '@/components/shared/search'
import { Logo } from '@/components/shared/logo'

const navigation = [
  { name: 'الرئيسية', href: '/', icon: Home },
  { name: 'المنتجات', href: '/products', icon: Utensils },
  { name: 'الخدمات', href: '/services', icon: Truck },
  { name: 'المدن', href: '/locations', icon: MapPin },
  { name: 'معرض الصور', href: '/gallery', icon: Camera },
  { name: 'الوصفات', href: '/recipes', icon: ChefHat },
  { name: 'عملاؤنا', href: '/clients', icon: Users },
  { name: 'من نحن', href: '/about', icon: Info },
  { name: 'المدونة', href: '/blog', icon: BookOpen },
]

export default function Header() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      {/* Enhanced Announcement Bar */}
      <div className="bg-gradient-to-r from-orange-600 via-red-600 to-orange-600 text-white py-3 text-center text-sm relative overflow-hidden">
        <div className="absolute inset-0 bg-black/5"></div>
        <div className="container relative z-10">
          <div className="flex items-center justify-center gap-8 flex-wrap">
            <span className="font-medium flex items-center gap-1">
              <span>📞</span>
              <span>{siteConfig.phone}</span>
            </span>
            <span className="flex items-center gap-1">
              <span>🚚</span>
              <span>توصيل مجاني +500 ريال</span>
            </span>
            <span className="flex items-center gap-1">
              <span>✅</span>
              <span>100% حلال معتمد</span>
            </span>
          </div>
        </div>
      </div>
      
      <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-gray-50 to-white border-b-2 border-food-primary/20 shadow-lg">
      <div className="container">
        {/* Main Header Row */}
        <div className="flex h-16 items-center justify-between">
          {/* New Logo Component */}
          <Logo variant="compact" size="md" />

          {/* Clean Simple Navigation */}
          <nav className="hidden lg:flex items-center space-x-1 space-x-reverse">
            {navigation.slice(0, 4).map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all",
                    isActive
                      ? "bg-food-primary text-white"
                      : "text-gray-700 hover:bg-food-primary/10 hover:text-food-primary"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </Link>
              )
            })}
            
            {/* Simple More Menu */}
            <div className="relative group">
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-gray-700 hover:text-food-primary hover:bg-food-primary/10 rounded-lg transition-all">
                <span>المزيد</span>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div className="absolute top-full right-0 mt-1 w-48 bg-white rounded-lg shadow-lg border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="p-2">
                  {navigation.slice(4).map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-2 px-3 py-2 text-sm text-gray-700 hover:text-food-primary hover:bg-gray-50 rounded-md transition-colors"
                      >
                        <Icon className="h-4 w-4" />
                        <span>{item.name}</span>
                      </Link>
                    )
                  })}
                </div>
              </div>
            </div>
          </nav>


          {/* Actions */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden lg:flex">
              <SearchComponent />
            </div>

            {/* Clean Action Buttons */}
            <div className="flex items-center gap-4">
              {/* Main CTA */}
              <Button className="hidden lg:inline-flex bg-food-primary hover:bg-food-primary/90 text-white px-4 py-2" asChild>
                <Link href="/rfq" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" />
                  عرض سعر
                </Link>
              </Button>
              
              {/* Contact Buttons */}
              <a
                href={`tel:${siteConfig.phone}`}
                className="hidden sm:flex items-center justify-center w-10 h-10 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors"
                aria-label="اتصل بنا"
              >
                <Phone className="h-5 w-5" />
              </a>
              
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:flex items-center justify-center w-10 h-10 bg-green-500 hover:bg-green-600 text-white rounded-lg transition-colors"
                aria-label="واتساب"
              >
                <MessageCircle className="h-5 w-5" />
              </a>

              {/* Mobile menu */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden w-10 h-10"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Simple Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white">
            <div className="p-4">
              <SearchComponent />
            </div>
            
            <nav className="p-4 pt-0">
              <div className="space-y-2">
                {navigation.map((item) => {
                  const Icon = item.icon
                  const isActive = pathname === item.href
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 p-3 rounded-lg transition-colors",
                        isActive
                          ? "bg-food-primary text-white"
                          : "text-gray-700 hover:bg-food-primary/10 hover:text-food-primary"
                      )}
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  )
                })}
              </div>

              <div className="mt-6 pt-6 border-t">
                <Link
                  href="/rfq"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block w-full bg-food-primary text-white text-center py-3 rounded-lg font-semibold mb-3"
                >
                  اطلب عرض سعر
                </Link>
                
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={`tel:${siteConfig.phone}`}
                    className="flex items-center justify-center gap-2 bg-blue-500 text-white py-2 rounded-lg"
                  >
                    <Phone className="h-4 w-4" />
                    اتصال
                  </a>
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-green-500 text-white py-2 rounded-lg"
                  >
                    <MessageCircle className="h-4 w-4" />
                    واتساب
                  </a>
                </div>
              </div>
            </nav>
          </div>
        )}
      </div>
      </header>
    </>
  )
}
