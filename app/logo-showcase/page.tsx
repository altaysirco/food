import { Logo, LogoIcon } from '@/components/shared/logo'
import { Card } from '@/components/ui/card'

export default function LogoShowcasePage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <h1 className="text-4xl font-bold text-center mb-12">عرض شعار فودز سبلاي</h1>
      
      {/* Logo Variations Section */}
      <div className="space-y-12">
        {/* Full Logo */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">اللوجو الكامل</h2>
          <div className="grid gap-8">
            <div className="space-y-4">
              <p className="text-gray-600">يستخدم في: Footer، الصفحات الرئيسية، المواد التسويقية</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg flex items-center justify-center">
                  <Logo variant="full" size="lg" asLink={false} />
                </div>
                <div className="bg-gray-900 p-6 rounded-lg flex items-center justify-center">
                  <Logo variant="full" size="lg" asLink={false} className="invert" />
                </div>
              </div>
              
              {/* Different Sizes */}
              <div className="mt-6">
                <h3 className="text-lg font-medium mb-4">أحجام مختلفة:</h3>
                <div className="flex flex-wrap gap-4 items-end">
                  <div className="text-center">
                    <Logo variant="full" size="sm" asLink={false} />
                    <p className="text-sm text-gray-500 mt-2">صغير</p>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="md" asLink={false} />
                    <p className="text-sm text-gray-500 mt-2">متوسط</p>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="lg" asLink={false} />
                    <p className="text-sm text-gray-500 mt-2">كبير</p>
                  </div>
                  <div className="text-center">
                    <Logo variant="full" size="xl" asLink={false} />
                    <p className="text-sm text-gray-500 mt-2">كبير جداً</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Compact Logo */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">اللوجو المختصر</h2>
          <div className="space-y-4">
            <p className="text-gray-600">يستخدم في: Header، الأماكن ذات المساحة المحدودة</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg flex items-center justify-center">
                <Logo variant="compact" size="lg" asLink={false} />
              </div>
              <div className="bg-gray-900 p-6 rounded-lg flex items-center justify-center">
                <Logo variant="compact" size="lg" asLink={false} className="invert" />
              </div>
            </div>
            
            {/* Different Sizes */}
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">أحجام مختلفة:</h3>
              <div className="flex flex-wrap gap-4 items-end">
                <div className="text-center">
                  <Logo variant="compact" size="sm" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">صغير</p>
                </div>
                <div className="text-center">
                  <Logo variant="compact" size="md" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">متوسط</p>
                </div>
                <div className="text-center">
                  <Logo variant="compact" size="lg" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">كبير</p>
                </div>
                <div className="text-center">
                  <Logo variant="compact" size="xl" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">كبير جداً</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Icon Logo */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">الأيقونة فقط</h2>
          <div className="space-y-4">
            <p className="text-gray-600">يستخدم في: Favicon، تطبيقات الموبايل، وسائل التواصل الاجتماعي</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center justify-center">
                <Logo variant="icon" size="lg" asLink={false} />
                <p className="text-sm text-gray-500 mt-2">عادي</p>
              </div>
              <div className="bg-gray-900 p-6 rounded-lg flex flex-col items-center justify-center">
                <Logo variant="icon" size="lg" asLink={false} className="invert" />
                <p className="text-sm text-gray-300 mt-2">معكوس</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 rounded-lg flex flex-col items-center justify-center">
                <LogoIcon size={60} className="bg-white rounded-xl" />
                <p className="text-sm text-white mt-2">مع خلفية</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg flex flex-col items-center justify-center">
                <Logo variant="icon" size="lg" asLink={false} showText={true} />
                <p className="text-sm text-gray-500 mt-2">مع نص</p>
              </div>
            </div>
            
            {/* Different Sizes */}
            <div className="mt-6">
              <h3 className="text-lg font-medium mb-4">أحجام مختلفة:</h3>
              <div className="flex flex-wrap gap-4 items-end">
                <div className="text-center">
                  <Logo variant="icon" size="sm" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">30×30</p>
                </div>
                <div className="text-center">
                  <Logo variant="icon" size="md" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">40×40</p>
                </div>
                <div className="text-center">
                  <Logo variant="icon" size="lg" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">60×60</p>
                </div>
                <div className="text-center">
                  <Logo variant="icon" size="xl" asLink={false} />
                  <p className="text-sm text-gray-500 mt-2">80×80</p>
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Usage Guidelines */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">إرشادات الاستخدام</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-3">الألوان</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <div className="w-full h-20 bg-[#4F46E5] rounded-lg mb-2"></div>
                  <p className="text-sm font-medium">الأزرق الأساسي</p>
                  <p className="text-xs text-gray-500">#4F46E5</p>
                </div>
                <div>
                  <div className="w-full h-20 bg-[#6366F1] rounded-lg mb-2"></div>
                  <p className="text-sm font-medium">الأزرق الفاتح</p>
                  <p className="text-xs text-gray-500">#6366F1</p>
                </div>
                <div>
                  <div className="w-full h-20 bg-[#3B82F6] rounded-lg mb-2"></div>
                  <p className="text-sm font-medium">الأزرق السماوي</p>
                  <p className="text-xs text-gray-500">#3B82F6</p>
                </div>
                <div>
                  <div className="w-full h-20 bg-[#64748B] rounded-lg mb-2"></div>
                  <p className="text-sm font-medium">الرمادي</p>
                  <p className="text-xs text-gray-500">#64748B</p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-3">المساحة الآمنة</h3>
              <p className="text-gray-600">يجب ترك مساحة آمنة حول اللوجو تعادل ارتفاع الأيقونة على الأقل.</p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-3">الخطوط</h3>
              <p className="text-gray-600">الخط الأساسي: Arial أو أي خط عربي حديث ونظيف</p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-3">ممنوعات الاستخدام</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>لا تغير الألوان الأساسية للوجو</li>
                <li>لا تمدد أو تضغط اللوجو</li>
                <li>لا تضع اللوجو على خلفيات مزدحمة</li>
                <li>لا تضف تأثيرات إضافية مثل الظلال أو التوهج</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Download Section */}
        <Card className="p-8 bg-gradient-to-br from-blue-50 to-purple-50">
          <h2 className="text-2xl font-semibold mb-6">تحميل ملفات اللوجو</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a 
              href="/logo-full.svg" 
              download 
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow text-center"
            >
              <Logo variant="full" size="sm" asLink={false} className="mx-auto mb-2" />
              <p className="font-medium">اللوجو الكامل</p>
              <p className="text-sm text-gray-500">SVG</p>
            </a>
            <a 
              href="/logo-compact.svg" 
              download 
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow text-center"
            >
              <Logo variant="compact" size="sm" asLink={false} className="mx-auto mb-2" />
              <p className="font-medium">اللوجو المختصر</p>
              <p className="text-sm text-gray-500">SVG</p>
            </a>
            <a 
              href="/logo-icon.svg" 
              download 
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition-shadow text-center"
            >
              <Logo variant="icon" size="md" asLink={false} className="mx-auto mb-2" />
              <p className="font-medium">الأيقونة</p>
              <p className="text-sm text-gray-500">SVG</p>
            </a>
          </div>
        </Card>
      </div>
    </div>
  )
}