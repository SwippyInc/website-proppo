import { absoluteUrl } from '@/lib/site'
import { INDEXABLE_PAGES } from '@/lib/pages'

// /sitemap.xml — every indexable page from the registry in lib/pages.js
// (noindex pages such as /thanks and the legacy landing pages are left out).
export default function sitemap() {
  const lastModified = new Date()
  return INDEXABLE_PAGES.map((page) => ({
    url: absoluteUrl(page.path),
    lastModified,
    changeFrequency: page.changeFrequency ?? 'monthly',
    priority: page.priority ?? 0.5,
  }))
}
