// Builds /llms.txt (an index, per https://llmstxt.org) and /llms-full.txt (the whole
// product knowledge base as one markdown document) for AI assistants and agents.
// Page list, pricing, OTAs and FAQs are generated from the same modules the site
// renders, so they cannot drift. The product feature lists below restate the
// SECTIONS copy in the app/(pages)/product/* pages: update both together.

import { SITE, absoluteUrl } from '@/lib/site'
import { INDEXABLE_PAGES } from '@/lib/pages'
import { OTAS, SOLUTIONS } from '@/constants'
import { BASE_RATE, PRICING_RULES, estimateMonthly, formatINR, ENTERPRISE_ROOM_THRESHOLD } from '@/lib/pricing'
import { HOME_FAQ, PRICING_FAQ, VIRTUAL_INVENTORY_FAQ } from '@/lib/faq'
import { POSTS, postPath, postToMarkdown } from '@/lib/blog'

const SECTION_ORDER = ['Overview', 'Product', 'Solutions', 'Channel Manager integrations', 'Resources', 'Blog']

const link = (p) => `- [${p.name}](${absoluteUrl(p.path)}): ${p.description}`

const KEY_FACTS = [
  `Product: ${SITE.name}, an all-in-one property management system (PMS) and hospitality SaaS`,
  `Company: ${SITE.legalName}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion}, India`,
  'Market: India. Built for hotels & resorts, vacation rentals & villas, and homestays & BnBs',
  `Pricing: from ₹${BASE_RATE} per room per month, GST extra (details: ${absoluteUrl('/pricing')})`,
  `Platforms: web dashboard (${SITE.appUrl}), iOS app (${SITE.appStore}), Android app (${SITE.playStore})`,
  `Directly connected OTAs: ${OTAS.map((o) => o.name).join(', ')}; 300+ OTA connectivity in total`,
  'Onboarding: most properties are fully onboarded within a week, OTA connections included',
  `AI agents: native agent support; connecting Claude directly to a Proppo account is coming soon (${absoluteUrl(postPath('run-your-property-from-your-ai-assistant'))})`,
  `Contact: ${SITE.email}, ${SITE.phoneDisplay}. Demos are booked with the "Book a demo" button on any page`,
]

export function buildLlmsTxt() {
  const groups = SECTION_ORDER.map((section) => {
    const pages = INDEXABLE_PAGES.filter((p) => p.section === section)
    return pages.length ? `## ${section}\n\n${pages.map(link).join('\n')}` : ''
  }).filter(Boolean)
  const legal = INDEXABLE_PAGES.filter((p) => p.section === 'Legal')

  return `# ${SITE.name}

> ${SITE.description}

${KEY_FACTS.map((f) => `- ${f}`).join('\n')}

## Full reference

- [llms-full.txt](${absoluteUrl('/llms-full.txt')}): The complete Proppo knowledge base in one markdown file: every module and feature, pricing rules with worked examples, OTA integrations, customer stories and FAQs. Read this first if you need detail.

${groups.join('\n\n')}

## Optional

${legal.map(link).join('\n')}
- [Sitemap](${absoluteUrl('/sitemap.xml')}): Every public page, for crawlers.
`
}

// ── llms-full.txt ────────────────────────────────────────────────

const PRODUCT = [
  {
    name: 'Property Management',
    path: '/product/property-management',
    intro: 'Reservations, front office and availability: the day-to-day core of the PMS.',
    groups: [
      ['Reservations & booking calendar', [
        'Manual, OTA, travel agent and group bookings all land in one live calendar',
        'Drag-and-drop room changes between rooms of the same type',
        'Full booking history (audit trail) and internal booking notes',
        'Split payments across OTA, guest and other payers on the same booking',
        'Automated email and WhatsApp confirmations to guest, agent and hotel',
      ]],
      ['Front office', ['Check-in / check-out', 'Room assignment', 'Early check-in / late check-out', 'Extend stay', 'Guest registration & documents', 'Folios & invoices']],
      ['Availability management', ['Live room availability', 'Occupancy calendar', 'Reservation timeline', 'Block rooms', 'Maintenance blocks', 'Hold inventory']],
    ],
  },
  {
    name: 'Inventory & Distribution',
    path: '/product/inventory-distribution',
    intro: 'What you sell, and everywhere it gets sold.',
    groups: [
      ['Rooms & physical inventory', ['Room types', 'Individual rooms', 'Bed configuration', 'Amenities', 'Capacity']],
      ['Virtual inventory (core differentiator)', [
        'List an entire villa, each room in it, and combined room configurations at the same time',
        'Linked inventory: a listing is open only if every room inside it is free',
        'Booking any listing closes every overlapping listing on every channel automatically; a cancellation reopens them',
        'Each listing (room or combo) has its own price and photos',
        `Deep dive with an interactive simulator: ${absoluteUrl('/product/virtual-inventory')}`,
      ]],
      ['Channel manager (core differentiator)', [
        'Real-time inventory, rate and booking sync',
        'Restriction sync: Stop Sell, Min/Max Stay, Closed to Arrival/Departure',
        `Direct connections: ${OTAS.map((o) => o.name).join(', ')}`,
        '300+ OTA connectivity',
      ]],
    ],
  },
  {
    name: 'Revenue & Booking',
    path: '/product/revenue-booking',
    intro: 'Everything that turns lookers into bookers.',
    groups: [
      ['Rate plans & pricing', ['Seasonal, weekend and occupancy pricing', 'Extra adult/child pricing', 'Taxes & GST', 'Discounts & coupons', 'Corporate and travel agent rates']],
      ['Direct booking engine', ['Website booking widget, mobile-friendly', 'Zero-commission direct bookings', 'Live availability and secure payments', 'Google Free Booking Links', 'Promo codes', 'Automated direct booking confirmation']],
      ['Website builder', ['Templates for hotel website generation', 'Native booking engine integration', 'Mobile responsive and SEO-ready', 'Contact forms, gallery, amenities and nearby attractions']],
    ],
  },
  {
    name: 'Guest Experience',
    path: '/product/guest-experience',
    intro: 'The stay, before and after arrival.',
    groups: [
      ['Web check-in', ['Online check-in ahead of arrival', 'ID upload', 'Faster front desk turnaround']],
      ['Digital guidebook', [
        'One guide per property: host note, directions (airport, bus, train, taxi, self drive), WiFi and contacts, house manual, safety & SOS numbers, food nearby, things to do (with prices), weather and packing',
        'Sent as a personal link on WhatsApp with the booking; a property-wide link/QR for welcome cards and room doors',
        'After checkout the personal link becomes a feedback page for 14 days',
        'Edit once in Proppo and every guest’s link updates instantly',
        `Deep dive: ${absoluteUrl('/product/guidebook')}`,
      ]],
      ['Communication & WhatsApp automation', [
        'Email confirmations and WhatsApp Business integration',
        'Automated messages through the stay: proposal, booking confirmation, web check-in link (2 days before), upsells such as bonfire or late checkout (day of arrival), GST invoice and review request (checkout), return-visit offer (weeks later)',
        'Sent in the property’s own name, triggered by bookings, check-ins and checkouts; no staff typing',
        `Deep dive with a live demo on your own WhatsApp: ${absoluteUrl('/product/whatsapp-automation')}`,
      ]],
    ],
  },
  {
    name: 'Operations',
    path: '/product/operations',
    intro: 'The back of house, in the same system as the front.',
    groups: [
      ['Restaurant', ['QR menu: digital menu, QR ordering, table and room ordering', 'Kitchen management: kitchen dashboard, live orders, KOT printing, order queue and status', 'Billing: restaurant billing, room posting, GST invoices, multiple payment modes']],
      ['Housekeeping', ['Room status (dirty / clean / in progress)', 'Staff assignment and cleaning tracking', 'Room readiness with real-time updates', 'Dedicated housekeeping login']],
      ['Vendors & procurement', ['Vendor management', 'Purchase entries by category', 'Stock management and inventory valuation', 'Recipe-based cost tracking', 'Purchase history']],
    ],
  },
  {
    name: 'Business & Admin',
    path: '/product/business-admin',
    intro: 'Finance, reporting, people and portfolio.',
    groups: [
      ['Finance & GST', ['Revenue, payment and outstanding reports', 'Accounting records and cash tracking', 'GST-ready monthly export with HSN/SAC-wise breakdown and B2B invoice summary']],
      ['Reports & analytics', ['Occupancy, booking trends, channel mix, room performance', 'Export to CSV and Excel']],
      ['User management & roles', ['10+ roles with defined permissions: Owner, Admin, Reception, Front Desk, Finance, Housekeeping, Kitchen, Restaurant Staff, Manager, Accountant', 'No shared logins']],
      ['Multi-property & Command Center', ['Switch between properties from one login', 'Command Center: cumulative cross-property view', 'Separate inventory, staff and reporting per property']],
      ['Payments', ['Razorpay: cards, UPI, netbanking, wallets and EMI', 'Partial deposits, payment links, online collection', 'Airpay integration coming soon']],
      ['Mobile apps', ['iOS and Android, full feature parity with the web dashboard', 'Bookings, check-ins, rate and inventory management, revenue overview, real-time notifications']],
      ['Travel agent module', ['Travel agent directory', 'Per-agent booking ledger, logged automatically', 'Automated agent notifications', 'Offline partner management']],
      ['Integrations', ['Channel Manager', 'Razorpay', 'WhatsApp Business API', 'Google Free Booking Links', 'Airpay (coming soon)']],
    ],
  },
]

const SOLUTION_PAINS = {
  '/solutions/hotels-resorts': [
    'Coordinating housekeeping and room status across a large property',
    'Running F&B alongside room operations without separate systems',
    'Managing OTA distribution at scale without manual rate updates',
    'Giving finance and ops teams the reporting they need without IT overhead',
  ],
  '/solutions/vacation-rentals-villas': [
    'Selling a villa whole and by room without overlap',
    'Keeping Airbnb, Booking.com and direct bookings in sync',
    'Managing a growing portfolio from one dashboard',
  ],
  '/solutions/homestays-bnbs': [
    'Answering the same guest questions on repeat, with no front desk to hand it to',
    'Keeping a handful of listings in sync by hand',
    'Wanting a professional booking experience without hotel-scale software',
  ],
}

const faqBlock = (items) => items.map((f) => `### ${f.q}\n\n${f.a}`).join('\n\n')

function pricingExamples() {
  const cases = [
    [6, ['channel'], 'A 6-room homestay with the channel manager'],
    [15, ['channel'], 'A 15-room property with the channel manager'],
    [20, ['channel', 'booking', 'whatsapp'], 'A 20-room hotel with channel manager, booking engine and WhatsApp messaging'],
    [30, ['channel', 'booking', 'pos', 'website'], 'A 30-room resort with channel manager, booking engine, restaurant POS and website'],
  ]
  return cases
    .map(([rooms, mods, label]) => {
      const m = estimateMonthly(rooms, mods)
      return `- ${label}: ₹${formatINR(m)}/month, or ₹${formatINR(m * 12 * 0.9)}/year billed annually (+ GST)`
    })
    .join('\n')
}

export function buildLlmsFullTxt() {
  const solutions = SOLUTIONS.map((s) => {
    const pains = SOLUTION_PAINS[s.href] ?? []
    return `### ${s.name}\n\n${s.desc}. Page: ${absoluteUrl(s.href)}\n\nProblems Proppo solves for this segment:\n${pains.map((p) => `- ${p}`).join('\n')}`
  }).join('\n\n')

  const product = PRODUCT.map(
    (c) =>
      `### ${c.name}\n\n${c.intro} Page: ${absoluteUrl(c.path)}\n\n` +
      c.groups.map(([title, items]) => `**${title}**\n${items.map((i) => `- ${i}`).join('\n')}`).join('\n\n')
  ).join('\n\n')

  const otas = OTAS.map((o) => `- **${o.name}**: ${o.line} ${absoluteUrl(`/product/inventory-distribution/channel-manager/${o.slug}`)}`).join('\n')

  return `# ${SITE.name}: complete reference

> ${SITE.description}

This document is generated from the ${SITE.url} source and is the most complete, machine-readable description of ${SITE.name}. Index of pages: ${absoluteUrl('/llms.txt')}.

## Key facts

${KEY_FACTS.map((f) => `- ${f}`).join('\n')}

## Who it is for

${solutions}

## Product

${product}

## Channel manager integrations

Every connection syncs rates and availability in real time, supports Stop Sell, Min/Max Stay and Closed to Arrival/Departure restrictions, and imports bookings into the Proppo calendar automatically. It is set up once from the Proppo dashboard.

${otas}

## Pricing

Interactive calculator: ${absoluteUrl('/pricing')}

${PRICING_RULES.map((r) => `- ${r}`).join('\n')}

Worked examples (estimates, before GST):

${pricingExamples()}

Properties with ${ENTERPRISE_ROOM_THRESHOLD}+ rooms and multi-property accounts: request a custom quote with the "Book a demo" button.

## Customer stories

### Cedar Cottages, Mashobra (Shimla)

Two villas and The Canopy House in the cedar forest, the property the Proppo team runs itself. Before Proppo it ran on paper. Now one calendar sells single rooms to couples, a full villa to families, both villas to big groups and the whole place for company retreats: 8 rooms and units, 4 combos, 12 ways to sell. The Canopy House's two bedrooms open into each other, so it is set up to always sell as one unit. "Proppo brought every OTA and our direct bookings into one calendar, no more double-checking three tabs before we confirm a room."

### Chaliha Hospitality, Guwahati (Assam)

Debajit Chaliha runs a six-bedroom and a three-bedroom home on Airbnb and chose Proppo for virtual inventory. Today his 9 rooms sell as 15 different units (6 combos); whichever one a guest books, the rest of the calendar takes care of itself.

## Frequently asked questions

${faqBlock(HOME_FAQ)}

## Pricing questions

${faqBlock(PRICING_FAQ)}

## Virtual inventory questions

${faqBlock(VIRTUAL_INVENTORY_FAQ)}

## From the blog

${POSTS.map((p) => `### ${p.title}\n\n${p.date} · ${absoluteUrl(postPath(p.slug))}\n\n${postToMarkdown(p)}`).join('\n\n')}

## Getting started and contact

- Book a demo: use the "Book a demo" button on any page of ${SITE.url} (a short form; the team follows up by call or WhatsApp)
- Existing customers log in at ${SITE.appUrl}
- Email: ${SITE.email}
- Phone: ${SITE.phoneDisplay}
- Address: ${SITE.legalName}, ${SITE.address.streetAddress}, ${SITE.address.addressLocality}, ${SITE.address.addressRegion} ${SITE.address.postalCode}, India
- Social: ${SITE.socials.map((s) => `[${s.name}](${s.url})`).join(', ')}

## All pages

${INDEXABLE_PAGES.map(link).join('\n')}
`
}
