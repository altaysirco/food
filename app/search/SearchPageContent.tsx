'use client'

import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { matchArabicText } from '@/lib/arabic'
import { Search, Filter } from 'lucide-react'

interface SearchResult {
  type: 'product' | 'category'
  slug: string
  nameAr: string
  category?: string
  description?: string
  url: string
  score: number
  image?: string
}

export default function SearchPageContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const [query, setQuery] = useState(initialQuery)
  const [results, setResults] = useState<SearchResult[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [filter, setFilter] = useState<'all' | 'product' | 'category'>('all')

  const performSearch = (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults([])
      return
    }
    setIsLoading(true)
    const searchResults: SearchResult[] = []
    // Search in products
    products.forEach(product => {
      const match = matchArabicText(searchQuery, product.nameAr, product.synonyms)
      const slugMatch = product.slug.toLowerCase().includes(searchQuery.toLowerCase())
      if (match.matches || slugMatch) {
        const category = categories.find(c => c.slug === product.category)
        searchResults.push({
          type: 'product',
          slug: product.slug,
          nameAr: product.nameAr,
          category: category?.nameAr,
          description: product.shortUse,
          url: `/products/${product.category}/${product.slug}`,
          score: slugMatch ? match.score + 20 : match.score,
          image: product.image
        })
      }
    })
    // Search in categories
    categories.forEach(category => {
      const nameMatch = matchArabicText(searchQuery, category.nameAr)
      const descMatch = matchArabicText(searchQuery, category.descriptionAr || '')
      const slugMatch = category.slug.toLowerCase().includes(searchQuery.toLowerCase())
      if (nameMatch.matches || descMatch.matches || slugMatch) {
        const score = Math.max(nameMatch.score, descMatch.score) + (slugMatch ? 20 : 0)
        searchResults.push({
          type: 'category',
          slug: category.slug,
          nameAr: category.nameAr,
          description: category.descriptionAr,
          url: `/products/${category.slug}`,
          score,
          image: category.image
        })
      }
    })
    // Sort by score
    const sortedResults = searchResults
      .sort((a, b) => b.score - a.score)
      .filter(result => filter === 'all' || result.type === filter)
    setResults(sortedResults)
    setIsLoading(false)
  }

  useEffect(() => {
    if (initialQuery) {
      performSearch(initialQuery)
    }
  }, [initialQuery])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    performSearch(query)
  }

  const filteredResults = results.filter(result => filter === 'all' || result.type === filter)

  return (
    <div className="container py-16 max-w-6xl">
      {/* Search Header */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4">البحث في المنتجات</h1>
        <p className="text-lg text-muted-foreground">
          ابحث في مجموعتنا الواسعة من المنتجات والفئات
        </p>
      </div>

      {/* Search Form */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <Search className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث في المنتجات... مثل: لحم بقري، دجاج، شاورما"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-4 pr-10 h-12 text-lg"
          />
          <Button 
            type="submit" 
            className="absolute left-2 top-1/2 -translate-y-1/2"
            size="sm"
          >
            بحث
          </Button>
        </div>
      </form>

      {/* Filters */}
      <div className="flex justify-center gap-2 mb-8">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
        >
          <Filter className="h-4 w-4 ml-2" />
          الكل ({results.length})
        </Button>
        <Button
          variant={filter === 'product' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('product')}
        >
          المنتجات ({results.filter(r => r.type === 'product').length})
        </Button>
        <Button
          variant={filter === 'category' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('category')}
        >
          الفئات ({results.filter(r => r.type === 'category').length})
        </Button>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="text-center py-12">
          <div className="animate-spin w-8 h-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-muted-foreground">جاري البحث...</p>
        </div>
      )}

      {/* Search Results */}
      {!isLoading && query && (
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4">
            نتائج البحث عن "{query}"
          </h2>
          <p className="text-muted-foreground">
            تم العثور على {filteredResults.length} نتيجة
          </p>
        </div>
      )}

      {/* Results Grid */}
      {!isLoading && filteredResults.length > 0 && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredResults.map((result) => (
            <Link key={`${result.type}-${result.slug}`} href={result.url} className="group">
              <Card className="h-full card-hover">
                {result.image && (
                  <div className="relative h-48 overflow-hidden rounded-t-lg">
                    <Image
                      src={`/images/${result.image}`}
                      alt={result.nameAr}
                      fill
                      className="object-cover transition-transform group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant={result.type === 'product' ? 'default' : 'secondary'}>
                      {result.type === 'product' ? 'منتج' : 'فئة'}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {result.score}% مطابقة
                    </Badge>
                  </div>
                  <CardTitle className="text-lg">{result.nameAr}</CardTitle>
                  {result.category && (
                    <CardDescription>فئة: {result.category}</CardDescription>
                  )}
                  {result.description && (
                    <CardDescription className="line-clamp-2">
                      {result.description}
                    </CardDescription>
                  )}
                </CardHeader>
              </Card>
            </Link>
          ))}
        </div>
      )}

      {/* No Results */}
      {!isLoading && query && filteredResults.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h3 className="text-xl font-semibold mb-2">لم يتم العثور على نتائج</h3>
          <p className="text-muted-foreground mb-6">
            لم نعثر على أي منتجات أو فئات تطابق بحثك عن "{query}"
          </p>
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">جرب:</p>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setQuery('لحم بقري')}>
                لحم بقري
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuery('دجاج')}>
                دجاج
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuery('شاورما')}>
                شاورما
              </Button>
              <Button variant="outline" size="sm" onClick={() => setQuery('خضروات')}>
                خضروات
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Popular Searches */}
      {!query && (
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-8">البحث الشائع</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-12">
            {['لحوم برازيلي', 'دجاج مجمد', 'شاورما جاهزة', 'خضروات مجمدة'].map((term) => (
              <Button
                key={term}
                variant="outline"
                className="h-20"
                onClick={() => {
                  setQuery(term)
                  performSearch(term)
                }}
              >
                <div className="text-center">
                  <div className="font-semibold">{term}</div>
                  <div className="text-xs text-muted-foreground">
                    {products.filter(p => 
                      matchArabicText(term, p.nameAr, p.synonyms).matches
                    ).length} منتج
                  </div>
                </div>
              </Button>
            ))}
          </div>

          {/* Categories Quick Access */}
          <h3 className="text-xl font-bold mb-6">تصفح حسب الفئة</h3>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <Link key={category.slug} href={`/products/${category.slug}`} className="group">
                <Card className="card-hover">
                  <CardHeader className="text-center">
                    <CardTitle className="text-lg">{category.nameAr}</CardTitle>
                    <CardDescription>{category.descriptionAr}</CardDescription>
                    <Badge variant="secondary">
                      {products.filter(p => p.category === category.slug).length} منتج
                    </Badge>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
