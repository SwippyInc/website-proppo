import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import VirtualInventory from '@/components/VirtualInventory'
import FaqSection from '@/components/FaqSection'
import { PageJsonLd } from '@/components/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { VIRTUAL_INVENTORY_FAQ } from '@/lib/faq'

// Deep dive behind /product/inventory-distribution#virtual-inventory (design handoff: VirtualInventory.tsx)
const PATH = '/product/virtual-inventory'
export const metadata = pageMetadata(PATH)

export default function Page() {
  return (
    <>
      <PageJsonLd path={PATH} />
      <NavBar />
      <VirtualInventory faq={<FaqSection title="Things owners ask us" items={VIRTUAL_INVENTORY_FAQ} />} />
      <Footer />
    </>
  )
}
