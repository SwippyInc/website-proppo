import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import Guidebook from '@/components/Guidebook'
import { PageJsonLd } from '@/components/JsonLd'
import { pageMetadata } from '@/lib/seo'

// Deep dive behind /product/guest-experience#guidebook (design handoff: Guidebook.tsx)
const PATH = '/product/guidebook'
export const metadata = pageMetadata(PATH)

export default function Page() {
  return (
    <>
      <PageJsonLd path={PATH} />
      <NavBar />
      <Guidebook />
      <Footer />
    </>
  )
}
