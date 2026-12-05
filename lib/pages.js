// The page registry: single source of truth for per-page <title>/description/canonical
// (lib/seo.js), /sitemap.xml, /llms.txt, /llms-full.txt and per-page JSON-LD
// (components/JsonLd.jsx). Adding a page? Register it here, then export
// pageMetadata(path) from its route (see AGENTS.md "SEO / AI crawlability").

import { OTAS } from '@/constants'
import { SITE } from '@/lib/site'
import { POSTS, postPath } from '@/lib/blog'

// section: groups pages in llms.txt · name: breadcrumb label
// noindex pages stay reachable (ad campaigns, utility screens) but are kept out of
// search results, the sitemap and llms.txt — e.g. the legacy landing pages quote old prices.
const STATIC_PAGES = [
  {
    path: '/',
    name: 'Home',
    section: 'Overview',
    title: 'Proppo: Hotel PMS, Channel Manager & Booking Engine for India',
    description:
      'One system for every property in India: PMS, a channel manager for Booking.com, Airbnb, MakeMyTrip and more, virtual inventory, a direct booking engine, WhatsApp guest messaging and GST-ready finance.',
    priority: 1,
    changeFrequency: 'weekly',
  },
  {
    path: '/pricing',
    name: 'Pricing',
    section: 'Overview',
    title: 'Pricing: From ₹75 per Room per Month',
    description:
      'Transparent per-room pricing for Proppo: ₹75/room/month for the PMS, with optional channel manager, booking engine, restaurant POS, WhatsApp messaging and website. 10% off annual billing.',
    priority: 0.9,
    changeFrequency: 'weekly',
  },
  {
    path: '/product',
    name: 'Product',
    section: 'Product',
    title: 'Product Overview: Every Tool a Property Runs On',
    description:
      'Explore Proppo by job to be done: property management, inventory and distribution, revenue and booking, guest experience, operations, and business and admin.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/property-management',
    name: 'Property Management',
    section: 'Product',
    title: 'Property Management: Reservations & Front Office',
    description:
      'A live booking calendar for manual, OTA, travel agent and group bookings, drag-and-drop room moves, check-in/out, folios and invoices, and real-time availability.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/inventory-distribution',
    name: 'Inventory & Distribution',
    section: 'Product',
    title: 'Inventory & Distribution: Channel Manager & Virtual Inventory',
    description:
      'Set up rooms once, sell whole villas and single rooms from linked inventory, and sync rates, availability, restrictions and bookings across every connected OTA in real time.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/virtual-inventory',
    name: 'Virtual Inventory',
    section: 'Product',
    title: 'Virtual Inventory: Sell a Villa Whole and Room by Room',
    description:
      'List an entire villa, every room in it and any combination at the same time on Airbnb, Booking.com and your website. Proppo closes overlapping listings the moment one is booked.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/revenue-booking',
    name: 'Revenue & Booking',
    section: 'Product',
    title: 'Rate Plans, Direct Booking Engine & Hotel Website Builder',
    description:
      'Seasonal, weekend and occupancy pricing, a zero-commission direct booking engine with Google Free Booking Links, and an SEO-ready hotel website builder.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/guest-experience',
    name: 'Guest Experience',
    section: 'Product',
    title: 'Guest Experience: Web Check-in, Guidebook & WhatsApp',
    description:
      'Online web check-in with ID upload, a digital guidebook unique to each property, and automated email and WhatsApp guest communication.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/whatsapp-automation',
    name: 'WhatsApp Automation',
    section: 'Product',
    title: 'WhatsApp Automation for Hotels: Try the Live Demo',
    description:
      'Send booking confirmations, check-in links, upsells, invoices and return-visit offers on WhatsApp automatically, in your property’s name. Try the live demo on your own phone.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/guidebook',
    name: 'Digital Guidebook',
    section: 'Product',
    title: 'Digital Guidebook for Hotels, Villas & Homestays',
    description:
      'Directions, WiFi, house rules, safety numbers, food nearby, things to do and the weather in one link on WhatsApp and one QR in the room. Answer guest questions before they ask.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/operations',
    name: 'Operations',
    section: 'Product',
    title: 'Hotel Operations: Restaurant POS, Housekeeping & Procurement',
    description:
      'QR menu ordering, kitchen dashboard with KOT printing, restaurant billing with room posting, live housekeeping status, vendor management and recipe-based food costing.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    path: '/product/business-admin',
    name: 'Business & Admin',
    section: 'Product',
    title: 'Finance & GST, Reports, Staff Roles & Multi-Property',
    description:
      'GST-ready monthly exports, revenue and occupancy reports, 10+ staff roles, a multi-property Command Center, Razorpay payments, mobile apps and a travel agent ledger.',
    priority: 0.7,
    changeFrequency: 'monthly',
  },
  {
    path: '/solutions/hotels-resorts',
    name: 'Hotels & Resorts',
    section: 'Solutions',
    title: 'Hotel & Resort PMS: Full-Service Operations in One System',
    description:
      'Room inventory, F&B, housekeeping, finance and OTA distribution for hotels and resorts with departments to coordinate, with role-based access for every team.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/solutions/vacation-rentals-villas',
    name: 'Vacation Rentals & Villas',
    section: 'Solutions',
    title: 'Software for Vacation Rentals & Villas: Never Sell It Twice',
    description:
      'Sell a villa whole or by the room with virtual inventory, keep Airbnb, Booking.com and direct bookings in sync, and run a growing portfolio from one dashboard.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/solutions/homestays-bnbs',
    name: 'Homestays & BnBs',
    section: 'Solutions',
    title: 'Homestay & BnB Management Software: Run It Like a Pro',
    description:
      'Everything a small property needs: WhatsApp guest messaging, web check-in, a direct booking engine and a channel manager, without a front desk team.',
    priority: 0.8,
    changeFrequency: 'monthly',
  },
  {
    path: '/resources',
    name: 'Resources',
    section: 'Resources',
    title: 'Resources: Guides, Case Studies & Help',
    description: 'Guides, property stories and help, whether you’re evaluating Proppo or already running on it.',
    priority: 0.5,
    changeFrequency: 'monthly',
  },
  {
    path: '/resources/blog',
    name: 'Blog',
    section: 'Resources',
    title: 'Blog: Guides & Product News for Hotels, Villas and Homestays',
    description:
      'Guides, product news and ideas for running hotels, villas and homestays in India, including how to run your property from an AI assistant with Proppo.',
    priority: 0.6,
    changeFrequency: 'weekly',
  },
  {
    path: '/resources/case-studies',
    name: 'Case Studies',
    section: 'Resources',
    title: 'Case Studies: Real Properties Running on Proppo',
    description:
      'How properties such as Cedar Cottages in Mashobra run every OTA and their direct bookings from one Proppo calendar.',
    priority: 0.6,
    changeFrequency: 'monthly',
  },
  { path: '/privacy-policy', name: 'Privacy Policy', section: 'Legal', title: 'Privacy Policy', description: 'How Swippy Tech LLP, the company behind Proppo, collects, uses and discloses your information when you use the service, and your privacy rights.', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/termsandconditions', name: 'Terms of Service', section: 'Legal', title: 'Terms of Service', description: 'The legal terms that govern your access to and use of the Proppo website, products and services, operated by Swippy Tech LLP in India.', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/refundandcancellation', name: 'Cancellation & Refund Policy', section: 'Legal', title: 'Cancellation & Refund Policy', description: 'Swippy Tech LLP\'s cancellation and refund policy for Proppo: orders are final and non-refundable, and how to raise a complaint.', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/data-deletion', name: 'Data Deletion Policy', section: 'Legal', title: 'Data Deletion Policy', description: 'How to request deletion of your personal data from Proppo by email, how requests are verified and how deletion is processed.', priority: 0.2, changeFrequency: 'yearly' },

  // Not indexed: legacy ad landing pages (outdated pricing), utility screens
  { path: '/landing', name: 'Landing', title: 'Proppo: Property Management Made Simple', description: SITE.tagline, noindex: true },
  { path: '/all-in-one', name: 'All-in-One', title: 'Proppo All-in-One', description: SITE.tagline, noindex: true },
  { path: '/proppo-saas', name: 'Proppo SaaS', title: 'Proppo SaaS', description: SITE.tagline, noindex: true },
  { path: '/thanks', name: 'Thank you', title: 'Thank You', description: 'Thanks for reaching out to Proppo.', noindex: true },
  { path: '/loop', name: 'Showreel', title: 'Product Showreel', description: SITE.tagline, noindex: true },
]

const OTA_PAGES = OTAS.map((ota) => ({
  path: `/product/inventory-distribution/channel-manager/${ota.slug}`,
  name: ota.name,
  section: 'Channel Manager integrations',
  title: `${ota.name} Channel Manager Integration`,
  description: `Connect ${ota.name} to the Proppo channel manager: real-time rate and availability sync, Stop Sell and Min/Max Stay restrictions, and automatic booking import.`,
  priority: 0.6,
  changeFrequency: 'monthly',
}))

const BLOG_PAGES = POSTS.map((post) => ({
  path: postPath(post.slug),
  name: post.title,
  section: 'Blog',
  title: post.title,
  description: post.description.length > 160 ? post.description.slice(0, post.description.lastIndexOf(' ', 157)) + '…' : post.description,
  priority: 0.6,
  changeFrequency: 'monthly',
}))

export const PAGES = [...STATIC_PAGES, ...OTA_PAGES, ...BLOG_PAGES]

export const INDEXABLE_PAGES = PAGES.filter((p) => !p.noindex)

export function getPage(path) {
  const clean = path && path !== '/' ? path.replace(/\/+$/, '') : '/'
  return PAGES.find((p) => p.path === clean) ?? null
}

// Home > ancestors that are real pages > page (skips path segments with no page, e.g. /solutions)
export function getBreadcrumbs(path) {
  const page = getPage(path)
  if (!page || page.path === '/') return []
  const segments = page.path.split('/').filter(Boolean)
  const crumbs = [{ name: 'Home', path: '/' }]
  for (let i = 1; i <= segments.length; i++) {
    const ancestor = getPage('/' + segments.slice(0, i).join('/'))
    if (ancestor) crumbs.push({ name: ancestor.name, path: ancestor.path })
  }
  return crumbs
}
