import { notFound } from 'next/navigation'
import { OTAS } from '@/constants'
import { pageMetadata } from '@/lib/seo'
import { PageJsonLd } from '@/components/JsonLd'
import OtaPage from './OtaPage'

// OTA pages (proppo-site-spec.md Section 6.4) — one static page per entry in OTAS
export function generateStaticParams() {
  return OTAS.map((o) => ({ ota: o.slug }))
}

export const dynamicParams = false

const pathFor = (slug) => `/product/inventory-distribution/channel-manager/${slug}`

export async function generateMetadata({ params }) {
  const { ota: slug } = await params
  return OTAS.some((o) => o.slug === slug) ? pageMetadata(pathFor(slug)) : {}
}

export default async function Page({ params }) {
  const { ota: slug } = await params
  const data = OTAS.find((o) => o.slug === slug)
  if (!data) notFound()
  return (
    <>
      <PageJsonLd path={pathFor(slug)} />
      <OtaPage ota={data} />
    </>
  )
}
