import { pageMetadata } from '@/lib/seo'
import { PageJsonLd } from '@/components/JsonLd'

// Metadata + structured data for this route, from the page registry in lib/pages.js
const PATH = '/solutions/vacation-rentals-villas'
export const metadata = pageMetadata(PATH)

export default function Layout({ children }) {
  return (
    <>
      <PageJsonLd path={PATH} />
      {children}
    </>
  )
}
