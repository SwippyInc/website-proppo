import { SITE } from '@/lib/site'

// /manifest.webmanifest — install metadata and brand colour for browsers.
export default function manifest() {
  return {
    name: `${SITE.name}: Property Management System`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: '/',
    display: 'browser',
    background_color: '#ffffff',
    theme_color: '#6840ff',
    icons: [{ src: '/favicon.ico', sizes: 'any', type: 'image/x-icon' }],
  }
}
