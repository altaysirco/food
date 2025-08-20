/**
 * Default SEO component for Foods Supply website
 * Implements SEO requirements from readme.md
 */

import { DefaultSeo } from 'next-seo'
import seoConfig from '@/next-seo.config'

export default function SEO() {
  return <DefaultSeo {...seoConfig} />
}
