// Site-wide facts (brand, contact, address, socials): used by the footer, JSON-LD,
// robots.txt and llms.txt. Kept small on purpose: client components import it.
// The page registry lives in lib/pages.js (server-only consumers).

export const SITE = {
  name: 'Proppo',
  url: 'https://proppo.in',
  locale: 'en_IN',
  tagline: 'One system for every property, from a single cottage to a full resort.',
  description:
    'Proppo is an all-in-one property management system (PMS) for hotels, resorts, villas, vacation rentals and homestays in India: reservations, a channel manager for every major OTA, virtual inventory, a direct booking engine, WhatsApp guest messaging, restaurant POS, housekeeping and GST-ready finance in one login.',
  legalName: 'Swippy Tech LLP',
  email: 'mail@proppo.in',
  phone: '+91-94188-55294',
  phoneDisplay: '+91 94188 55294',
  address: {
    streetAddress: 'Cedar Cottages, Nepali Road, Mashobra-2',
    addressLocality: 'Shimla',
    addressRegion: 'Himachal Pradesh',
    postalCode: '171007',
    addressCountry: 'IN',
  },
  appUrl: 'https://pms.proppo.in',
  playStore: 'https://play.google.com/store/apps/details?id=in.proppo.app',
  appStore: 'https://apps.apple.com/in/app/proppo/id6754452967',
  socials: [
    { name: 'Instagram', url: 'https://www.instagram.com/swippytech/', icon: 'instagram_logo' },
    { name: 'Facebook', url: 'https://www.facebook.com/swippycrm/', icon: 'fb_logo' },
    { name: 'YouTube', url: 'https://www.youtube.com/@SwippyTech', icon: 'youtube_logo' },
    { name: 'X', url: 'https://x.com/Swippy_tech', icon: 'x_logo' },
    { name: 'LinkedIn', url: 'https://in.linkedin.com/company/swippytech', icon: 'linkedin_logo' },
    { name: 'F6S', url: 'https://www.f6s.com/company/swippy-tech-llp', icon: 'f6s_logo' },
    { name: 'Crunchbase', url: 'https://www.crunchbase.com/organization/swippy-tech', icon: 'crunchbase_logo' },
  ],
}

export const absoluteUrl = (path = '/') => (path === '/' ? SITE.url : `${SITE.url}${path}`)
