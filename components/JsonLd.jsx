import { SITE, absoluteUrl } from '@/lib/site'
import { getPage, getBreadcrumbs } from '@/lib/pages'
import { BASE_RATE, CURRENCY } from '@/lib/pricing'
import { PRODUCT_CATEGORIES } from '@/constants'

// schema.org structured data. Search engines and AI crawlers read these
// <script type="application/ld+json"> blocks straight from the static HTML.

export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // escape "<" so copy can never close the script tag
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
    />
  )
}

export const ORG_ID = `${SITE.url}/#organization`
export const WEBSITE_ID = `${SITE.url}/#website`
export const SOFTWARE_ID = `${SITE.url}/#software`

// Site-wide entity graph (rendered once, in the root layout)
export function SiteJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        url: SITE.url,
        logo: { '@type': 'ImageObject', url: absoluteUrl('/images/proppo_logo.png') },
        description: SITE.description,
        email: SITE.email,
        telephone: SITE.phone,
        address: { '@type': 'PostalAddress', ...SITE.address },
        areaServed: { '@type': 'Country', name: 'India' },
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: SITE.email,
            telephone: SITE.phone,
            areaServed: 'IN',
            availableLanguage: ['en', 'hi'],
          },
        ],
        sameAs: SITE.socials.map((s) => s.url),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE.url,
        name: SITE.name,
        description: SITE.description,
        inLanguage: 'en-IN',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'SoftwareApplication',
        '@id': SOFTWARE_ID,
        name: SITE.name,
        url: SITE.url,
        description: SITE.description,
        applicationCategory: 'BusinessApplication',
        applicationSubCategory: 'Hotel property management system (PMS)',
        operatingSystem: 'Web, iOS, Android',
        installUrl: [SITE.appStore, SITE.playStore],
        publisher: { '@id': ORG_ID },
        audience: {
          '@type': 'BusinessAudience',
          audienceType: 'Hotels, resorts, villas, vacation rentals, homestays and BnBs in India',
        },
        featureList: [
          'Reservations & booking calendar',
          'Channel manager with real-time OTA sync',
          'Virtual inventory (sell a villa whole and room by room)',
          'Direct booking engine (zero commission)',
          'Hotel website builder',
          'WhatsApp guest messaging automation',
          'Web check-in and digital guidebook',
          'Restaurant POS, QR menu and kitchen display',
          'Housekeeping',
          'Finance, GST reports and payments',
          'Multi-property Command Center',
          'iOS and Android apps',
          'Native AI agent support (connect Claude: coming soon)',
        ],
        offers: {
          '@type': 'Offer',
          url: absoluteUrl('/pricing'),
          price: BASE_RATE,
          priceCurrency: CURRENCY,
          description: `From ₹${BASE_RATE} per room per month (GST extra). Add-on modules and enterprise pricing available.`,
          priceSpecification: {
            '@type': 'UnitPriceSpecification',
            price: BASE_RATE,
            priceCurrency: CURRENCY,
            unitText: 'per room per month',
            valueAddedTaxIncluded: false,
          },
        },
        hasPart: PRODUCT_CATEGORIES.map((c) => ({
          '@type': 'WebPage',
          name: c.name,
          description: c.desc,
          url: absoluteUrl(c.href),
        })),
      },
    ],
  }
  return <JsonLd data={data} />
}

export function FaqJsonLd({ items }) {
  return (
    <JsonLd
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      }}
    />
  )
}

// Per-page WebPage + BreadcrumbList for a registered path (lib/pages.js PAGES).
// Rendered by each route's server layout.js (or a server page.js), so it is in the static HTML.
export function PageJsonLd({ path }) {
  const page = getPage(path)
  if (!page || page.noindex) return null
  const url = absoluteUrl(page.path)
  const crumbs = getBreadcrumbs(page.path)
  const graph = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en-IN',
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': SOFTWARE_ID },
      ...(crumbs.length ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    },
  ]
  if (crumbs.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: absoluteUrl(c.path) })),
    })
  }
  return <JsonLd data={{ '@context': 'https://schema.org', '@graph': graph }} />
}
