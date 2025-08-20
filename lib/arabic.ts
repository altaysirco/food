/**
 * Arabic text normalization and search utilities
 * Implements requirements from readme.md for Arabic text processing
 */

/**
 * Normalize Arabic text for search purposes
 * Strips tashkeel (diacritics) and standardizes characters
 */
export function normalizeArabic(text: string): string {
  return text
    // Remove tashkeel (diacritics) - Unicode range U+064B to U+065F
    .replace(/[\u064B-\u065F]/g, '')
    // Normalize Alef variants
    .replace(/[أإآ]/g, 'ا')
    // Normalize Teh Marbuta
    .replace(/[ة]/g, 'ه')
    // Normalize Alef Maksura  
    .replace(/[ى]/g, 'ي')
    // Normalize Waw with Hamza
    .replace(/[ؤ]/g, 'و')
    // Normalize Yeh with Hamza
    .replace(/[ئ]/g, 'ي')
    // Remove extra whitespace
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase()
}

/**
 * Strip all tashkeel (diacritics) from Arabic text
 */
export function stripTashkeel(text: string): string {
  return text.replace(/[\u064B-\u065F]/g, '')
}

/**
 * Check if text contains Arabic characters
 */
export function hasArabic(text: string): boolean {
  return /[\u0600-\u06FF]/.test(text)
}

/**
 * Extract Arabic words from text
 */
export function extractArabicWords(text: string): string[] {
  const arabicMatches = text.match(/[\u0600-\u06FF\s]+/g)
  if (!arabicMatches) return []
  
  return arabicMatches
    .join(' ')
    .split(/\s+/)
    .filter(word => word.length > 1 && hasArabic(word))
    .map(word => normalizeArabic(word))
}

/**
 * Count Arabic words in text
 */
export function countArabicWords(text: string): number {
  return extractArabicWords(text).length
}

/**
 * Advanced Arabic search matching
 * Handles partial matches, synonyms, and fuzzy matching
 */
export function matchArabicText(searchTerm: string, targetText: string, synonyms: string[] = []): {
  matches: boolean
  score: number
  type: 'exact' | 'partial' | 'synonym' | 'fuzzy'
} {
  const normalizedSearch = normalizeArabic(searchTerm)
  const normalizedTarget = normalizeArabic(targetText)
  const normalizedSynonyms = synonyms.map(s => normalizeArabic(s))

  // Exact match
  if (normalizedTarget === normalizedSearch) {
    return { matches: true, score: 100, type: 'exact' }
  }

  // Partial match
  if (normalizedTarget.includes(normalizedSearch)) {
    const score = Math.round((normalizedSearch.length / normalizedTarget.length) * 80)
    return { matches: true, score, type: 'partial' }
  }

  // Synonym match
  for (const synonym of normalizedSynonyms) {
    if (synonym.includes(normalizedSearch) || normalizedSearch.includes(synonym)) {
      return { matches: true, score: 70, type: 'synonym' }
    }
  }

  // Word-level fuzzy matching
  const searchWords = normalizedSearch.split(' ').filter(w => w.length > 1)
  const targetWords = normalizedTarget.split(' ').filter(w => w.length > 1)
  
  let matchedWords = 0
  for (const searchWord of searchWords) {
    for (const targetWord of targetWords) {
      if (targetWord.includes(searchWord) || searchWord.includes(targetWord)) {
        matchedWords++
        break
      }
    }
  }

  if (matchedWords > 0) {
    const score = Math.round((matchedWords / searchWords.length) * 60)
    return { matches: score >= 30, score, type: 'fuzzy' }
  }

  return { matches: false, score: 0, type: 'fuzzy' }
}

/**
 * Validate Arabic content quality
 */
export function validateArabicContent(text: string): {
  isValid: boolean
  issues: string[]
  suggestions: string[]
} {
  const issues: string[] = []
  const suggestions: string[] = []

  // Check minimum Arabic content
  const arabicRatio = (text.match(/[\u0600-\u06FF]/g)?.length || 0) / text.length
  if (arabicRatio < 0.3) {
    issues.push('نسبة المحتوى العربي منخفضة')
    suggestions.push('أضف المزيد من المحتوى العربي')
  }

  // Check for mixed languages in same sentence
  const sentences = text.split(/[.!?؟]/)
  for (const sentence of sentences) {
    const hasArabicChars = /[\u0600-\u06FF]/.test(sentence)
    const hasLatinChars = /[a-zA-Z]/.test(sentence)
    if (hasArabicChars && hasLatinChars && sentence.length > 50) {
      issues.push('خلط اللغات في نفس الجملة')
      suggestions.push('فصل النصوص العربية والإنجليزية')
      break
    }
  }

  // Check for proper RTL punctuation
  if (text.includes('?') && !text.includes('؟')) {
    issues.push('استخدام علامات ترقيم إنجليزية')
    suggestions.push('استخدم علامة الاستفهام العربية ؟')
  }

  // Check word count
  const wordCount = countArabicWords(text)
  if (wordCount < 50) {
    issues.push('عدد الكلمات العربية قليل')
    suggestions.push('أضف المزيد من المحتوى التفصيلي')
  }

  return {
    isValid: issues.length === 0,
    issues,
    suggestions
  }
}

/**
 * Generate Arabic slug from text
 */
export function generateArabicSlug(text: string): string {
  return normalizeArabic(text)
    .replace(/[^\u0600-\u06FF\w\s-]/g, '') // Keep Arabic, alphanumeric, spaces, hyphens
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Format Arabic numbers for display
 */
export function formatArabicNumber(num: number): string {
  // Convert to Arabic-Indic numerals if needed
  return num.toLocaleString('ar-SA')
}

/**
 * Get text direction based on content
 */
export function getTextDirection(text: string): 'rtl' | 'ltr' | 'auto' {
  const arabicChars = (text.match(/[\u0600-\u06FF]/g) || []).length
  const latinChars = (text.match(/[a-zA-Z]/g) || []).length
  
  if (arabicChars > latinChars) return 'rtl'
  if (latinChars > arabicChars) return 'ltr'
  return 'auto'
}
