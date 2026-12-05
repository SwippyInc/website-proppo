import Showreel from '@/components/Showreel'
import { pageMetadata } from '@/lib/seo'

// Ambient product showreel for demo screens / background tabs.
// Deliberately noindex (registered with noindex in lib/pages.js) — an internal utility screen, not a marketing page.
export const metadata = pageMetadata('/loop')

export default function LoopPage() {
  return <Showreel />
}
