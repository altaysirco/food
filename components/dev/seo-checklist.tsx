'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { CheckCircle, XCircle, AlertCircle, Eye, EyeOff } from 'lucide-react'

interface SEOCheckResult {
  test: string
  passed: boolean
  value?: string | number
  expected?: string | number
  description: string
}

interface SEOChecklistProps {
  pageName: string
  expectedWordCount?: { min: number; max: number }
  expectedInternalLinks?: number
}

export default function SEOChecklist({ 
  pageName, 
  expectedWordCount = { min: 200, max: 1000 },
  expectedInternalLinks = 6 
}: SEOChecklistProps) {
  const [results, setResults] = useState<SEOCheckResult[]>([])
  const [isVisible, setIsVisible] = useState(false)
  const [score, setScore] = useState(0)

  useEffect(() => {
    // Only run in development
    if (process.env.NODE_ENV !== 'development') return

    const checkSEO = () => {
      const checks: SEOCheckResult[] = []

      // 1. H1 Tag Check
      const h1Elements = document.querySelectorAll('h1')
      checks.push({
        test: 'H1 Tag',
        passed: h1Elements.length === 1,
        value: h1Elements.length,
        expected: 1,
        description: 'يجب أن تحتوي الصفحة على عنصر H1 واحد فقط'
      })

      // 2. H1 Content Check (Arabic)
      const h1Text = h1Elements[0]?.textContent || ''
      checks.push({
        test: 'H1 Arabic Content',
        passed: /[\u0600-\u06FF]/.test(h1Text) && h1Text.length > 10,
        value: h1Text.slice(0, 50) + (h1Text.length > 50 ? '...' : ''),
        description: 'يجب أن يحتوي H1 على نص عربي ذي معنى'
      })

      // 3. Meta Description Check
      const metaDescription = document.querySelector('meta[name="description"]')?.getAttribute('content') || ''
      checks.push({
        test: 'Meta Description',
        passed: metaDescription.length >= 140 && metaDescription.length <= 160,
        value: metaDescription.length,
        expected: '140-160 chars',
        description: 'يجب أن يكون الوصف بين 140-160 حرف'
      })

      // 4. Title Tag Check
      const title = document.title
      checks.push({
        test: 'Title Tag',
        passed: title.length <= 60 && title.length >= 30,
        value: title.length,
        expected: '30-60 chars',
        description: 'يجب أن يكون العنوان بين 30-60 حرف'
      })

      // 5. Canonical URL Check
      const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href')
      checks.push({
        test: 'Canonical URL',
        passed: !!canonical && canonical.includes('foods-supply.sa'),
        value: canonical || 'Not found',
        description: 'يجب وجود رابط canonical صحيح'
      })

      // 6. Schema Markup Check
      const schemaScripts = document.querySelectorAll('script[type="application/ld+json"]')
      checks.push({
        test: 'Schema Markup',
        passed: schemaScripts.length >= 1,
        value: schemaScripts.length,
        expected: '≥1',
        description: 'يجب وجود بيانات منظمة JSON-LD'
      })

      // 7. Internal Links Check
      const internalLinks = document.querySelectorAll('a[href^="/"], a[href*="foods-supply.sa"]').length
      checks.push({
        test: 'Internal Links',
        passed: internalLinks >= expectedInternalLinks,
        value: internalLinks,
        expected: `≥${expectedInternalLinks}`,
        description: `يجب وجود ${expectedInternalLinks} روابط داخلية على الأقل`
      })

      // 8. Word Count Check
      const bodyText = document.body.innerText || ''
      const arabicWords = bodyText.match(/[\u0600-\u06FF\s]+/g)?.join(' ').split(/\s+/).filter(w => w.length > 1).length || 0
      checks.push({
        test: 'Arabic Word Count',
        passed: arabicWords >= expectedWordCount.min && arabicWords <= expectedWordCount.max,
        value: arabicWords,
        expected: `${expectedWordCount.min}-${expectedWordCount.max}`,
        description: `يجب أن يكون عدد الكلمات العربية بين ${expectedWordCount.min}-${expectedWordCount.max}`
      })

      // 9. Images Alt Text Check
      const images = document.querySelectorAll('img')
      const imagesWithAlt = Array.from(images).filter(img => img.getAttribute('alt')?.trim()).length
      checks.push({
        test: 'Images Alt Text',
        passed: images.length === 0 || (imagesWithAlt / images.length) >= 0.9,
        value: `${imagesWithAlt}/${images.length}`,
        description: 'يجب أن تحتوي 90% من الصور على نص بديل'
      })

      // 10. Arabic Content Check
      const arabicTextRatio = (bodyText.match(/[\u0600-\u06FF]/g)?.length || 0) / bodyText.length
      checks.push({
        test: 'Arabic Content Ratio',
        passed: arabicTextRatio >= 0.3,
        value: Math.round(arabicTextRatio * 100) + '%',
        expected: '≥30%',
        description: 'يجب أن يكون 30% من المحتوى على الأقل باللغة العربية'
      })

      // 11. Mobile Viewport Check
      const viewport = document.querySelector('meta[name="viewport"]')?.getAttribute('content')
      checks.push({
        test: 'Mobile Viewport',
        passed: !!viewport && viewport.includes('width=device-width'),
        value: viewport || 'Not found',
        description: 'يجب وجود viewport meta tag للجوال'
      })

      // 12. Page Load Performance
      if (window.performance) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart
        checks.push({
          test: 'Page Load Time',
          passed: loadTime < 3000,
          value: Math.round(loadTime) + 'ms',
          expected: '<3000ms',
          description: 'يجب أن يكون وقت تحميل الصفحة أقل من 3 ثوان'
        })
      }

      setResults(checks)
      
      // Calculate score
      const passedTests = checks.filter(check => check.passed).length
      const totalTests = checks.length
      setScore(Math.round((passedTests / totalTests) * 100))
    }

    // Run checks after a short delay to ensure page is fully loaded
    const timer = setTimeout(checkSEO, 1000)
    return () => clearTimeout(timer)
  }, [expectedWordCount.min, expectedWordCount.max, expectedInternalLinks])

  // Only show in development
  if (process.env.NODE_ENV !== 'development') return null

  const passedCount = results.filter(r => r.passed).length
  const totalCount = results.length

  return (
    <div className="fixed bottom-4 right-4 z-50 w-80">
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsVisible(!isVisible)}
        className="mb-2 bg-background/90 backdrop-blur"
      >
        {isVisible ? <EyeOff className="h-4 w-4 ml-2" /> : <Eye className="h-4 w-4 ml-2" />}
        SEO Score: {score}%
      </Button>

      {isVisible && (
        <Card className="bg-background/95 backdrop-blur border">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center justify-between">
              <span>SEO Checklist - {pageName}</span>
              <Badge variant={score >= 90 ? 'default' : score >= 70 ? 'secondary' : 'destructive'}>
                {passedCount}/{totalCount}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="max-h-96 overflow-y-auto">
            <Accordion type="single" collapsible>
              <AccordionItem value="results">
                <AccordionTrigger className="text-sm">
                  عرض النتائج التفصيلية
                </AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {results.map((result, index) => (
                      <div
                        key={index}
                        className={`p-3 rounded-md border text-sm ${
                          result.passed 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          {result.passed ? (
                            <CheckCircle className="h-4 w-4 text-green-600" />
                          ) : (
                            <XCircle className="h-4 w-4 text-red-600" />
                          )}
                          <span className="font-medium">{result.test}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">
                          {result.description}
                        </p>
                        {(result.value !== undefined || result.expected !== undefined) && (
                          <div className="text-xs">
                            {result.value !== undefined && (
                              <span>القيمة: {result.value}</span>
                            )}
                            {result.expected !== undefined && (
                              <span className="ml-2">المتوقع: {result.expected}</span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <div className="mt-4 p-3 bg-muted rounded-md">
              <div className="text-sm font-medium mb-1">
                إجمالي النقاط: {score}%
              </div>
              <div className="text-xs text-muted-foreground">
                {score >= 90 && '🎉 ممتاز! الصفحة محسنة بشكل مثالي'}
                {score >= 70 && score < 90 && '👍 جيد! بعض التحسينات مطلوبة'}
                {score < 70 && '⚠️ يحتاج تحسين! راجع العناصر الفاشلة'}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
