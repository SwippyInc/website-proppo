import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import WhatsAppAutomation from '@/components/WhatsAppAutomation'
import { PageJsonLd } from '@/components/JsonLd'
import { pageMetadata } from '@/lib/seo'

// Deep dive behind /product/guest-experience#communication (design handoff: WhatsAppAutomation.tsx)
const PATH = '/product/whatsapp-automation'
export const metadata = pageMetadata(PATH)

export default function Page() {
  return (
    <>
      <PageJsonLd path={PATH} />
      <NavBar />
      <WhatsAppAutomation />
      <Footer />
    </>
  )
}
