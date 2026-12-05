import { SITE, absoluteUrl } from '@/lib/site'
import { getPage } from '@/lib/pages'

// Next.js Metadata for a registered page (lib/pages.js PAGES).
// Gives every route its own title, description, canonical URL, Open Graph and
// Twitter card. The image is app/opengraph-image.js; it is set explicitly because a
// route's own `openGraph` object replaces the parent's, which would drop the file-based image.
const OG_IMAGE = { url: '/opengraph-image', width: 1200, height: 630, alt: 'Proppo: one system for every property, from a single cottage to a full resort' }

export function pageMetadata(path, overrides = {}) {
  const page = getPage(path)
  if (!page) throw new Error(`pageMetadata: "${path}" is not registered in lib/pages.js PAGES`)
  const url = absoluteUrl(page.path)
  const isHome = page.path === '/'
  const fullTitle = isHome ? page.title : `${page.title} | ${SITE.name}`
  return {
    // home sets an absolute title; everything else goes through the root template "%s | Proppo"
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'website',
      siteName: SITE.name,
      locale: SITE.locale,
      url,
      title: fullTitle,
      description: page.description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: page.description,
      images: [OG_IMAGE.url],
    },
    ...(page.noindex ? { robots: { index: false, follow: true } } : {}),
    ...overrides,
  }
}
