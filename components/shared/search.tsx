'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { products } from '@/data/products'
import { categories } from '@/data/categories'
import { normalizeArabic, matchArabicText } from '@/lib/arabic'
import Link from 'next/link'

interface SearchResult {
  type: 'product' | 'category'
  slug: string
  nameAr: string
  category?: string
  description?: string
  url: string
  score?: number
}

export default function SearchComponent() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)

  const searchProducts = (searchQuery: string): SearchResult[] => {
    if (!searchQuery.trim()) return []

    const results: SearchResult[] = []

    // Search in products with advanced matching
    products.forEach(product => {
      const match = matchArabicText(searchQuery, product.nameAr, product.synonyms)
      
      // Also check English slug
      const slugMatch = product.slug.toLowerCase().includes(searchQuery.toLowerCase())
      
      if (match.matches || slugMatch) {
        const category = categories.find(c => c.slug === product.category)
        results.push({
          type: 'product',
          slug: product.slug,
          nameAr: product.nameAr,
          category: category?.nameAr,
          description: product.shortUse,
          url: `/products/${product.category}/${product.slug}`,
          score: slugMatch ? match.score + 20 : match.score
        })
      }
    })

    // Search in categories with advanced matching  
    categories.forEach(category => {
      const nameMatch = matchArabicText(searchQuery, category.nameAr)
      const descMatch = matchArabicText(searchQuery, category.descriptionAr || '')
      const slugMatch = category.slug.toLowerCase().includes(searchQuery.toLowerCase())
      
      if (nameMatch.matches || descMatch.matches || slugMatch) {
        const score = Math.max(nameMatch.score, descMatch.score) + (slugMatch ? 20 : 0)
        results.push({
          type: 'category',
          slug: category.slug,
          nameAr: category.nameAr,
          description: category.descriptionAr,
          url: `/products/${category.slug}`,
          score
        })
      }
    })

    // Sort by score (highest first) and limit results
    return results
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .slice(0, 8)
  }

  useEffect(() => {
    if (query.length >= 2) {
      const searchResults = searchProducts(query)
      setResults(searchResults)
      setIsOpen(true)
    } else {
      setResults([])
      setIsOpen(false)
    }
  }, [query])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const highlightMatch = (text: string, query: string) => {
    if (!query) return text
    
    const normalizedText = normalizeArabic(text)
    const normalizedQuery = normalizeArabic(query)
    const index = normalizedText.indexOf(normalizedQuery)
    
    if (index === -1) return text
    
    const start = text.slice(0, index)
    const match = text.slice(index, index + query.length)
    const end = text.slice(index + query.length)
    
    return (
      <>
        {start}
        <mark className="bg-primary/20 text-primary">{match}</mark>
        {end}
      </>
    )
  }

  return (
    <div className="relative w-full max-w-md" ref={searchRef}>
      <div className="relative">
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <Search className="h-5 w-5 text-primary" />
        </div>
        <Input
          type="text"
          placeholder="🔍 ابحث عن المنتجات، الفئات..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="pl-4 pr-12 py-3 text-base rounded-2xl border-2 border-border/30 focus:border-primary/50 bg-background/80 backdrop-blur-sm shadow-lg focus:shadow-xl transition-all duration-300 placeholder:text-muted-foreground/70"
        />
        {query && (
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 top-1/2 h-8 w-8 -translate-y-1/2 p-0 rounded-full hover:bg-destructive/10 hover:text-destructive"
            onClick={() => {
              setQuery('')
              setIsOpen(false)
            }}
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {isOpen && results.length > 0 && (
        <div className="absolute top-full z-50 w-full mt-2 rounded-2xl border border-border/20 bg-background/95 backdrop-blur-lg shadow-2xl max-h-96 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center gap-2 mb-4 text-sm font-semibold text-muted-foreground">
              <Search className="h-4 w-4" />
              <span>نتائج البحث ({results.length})</span>
            </div>
            <div className="space-y-2">
              {results.map((result, index) => (
                <Link
                  key={`${result.type}-${result.slug}`}
                  href={result.url}
                  onClick={() => setIsOpen(false)}
                  className="block"
                >
                  <div className="flex items-start gap-4 rounded-xl p-4 hover:bg-gradient-to-r hover:from-primary/5 hover:to-accent/5 transition-all duration-300 group border border-transparent hover:border-primary/20 hover:shadow-lg">
                    <div className="w-12 h-12 bg-muted/50 rounded-xl flex items-center justify-center overflow-hidden">
                      <span className="text-lg">
                        {result.type === 'product' ? '🥩' : '📁'}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-bold text-foreground group-hover:text-primary transition-colors">
                          {highlightMatch(result.nameAr, query)}
                        </h4>
                        <Badge 
                          variant={result.type === 'product' ? 'default' : 'secondary'} 
                          className={`text-xs font-medium ${
                            result.type === 'product' 
                              ? 'bg-green-500/10 text-green-600 border border-green-500/20' 
                              : 'bg-blue-500/10 text-blue-600 border border-blue-500/20'
                          }`}
                        >
                          {result.type === 'product' ? '📦 منتج' : '📂 فئة'}
                        </Badge>
                      </div>
                      {result.category && (
                        <p className="text-sm text-muted-foreground mb-1">
                          فئة: {result.category}
                        </p>
                      )}
                      {result.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2 group-hover:text-muted-foreground/80 transition-colors">
                          {result.description}
                        </p>
                      )}
                    </div>
                    <div className="w-6 h-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Search className="h-3 w-3 text-primary" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {isOpen && query.length >= 2 && results.length === 0 && (
        <div className="absolute top-full z-50 w-full mt-2 rounded-2xl border border-border/20 bg-background/95 backdrop-blur-lg shadow-2xl">
          <div className="p-8 text-center">
            <div className="w-16 h-16 bg-muted/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground/50" />
            </div>
            <p className="text-lg font-semibold text-foreground mb-2">لم يتم العثور على نتائج</p>
            <p className="text-sm text-muted-foreground mb-4">جرب كلمات بحث مختلفة لـ "{query}"</p>
          </div>
        </div>
      )}
    </div>
  )
}
