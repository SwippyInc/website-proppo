import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import LiveExamples from '@/components/LiveExamples'
import NavBar from '@/components/NavBar'
import FaqSection from '@/components/FaqSection'
import { PageJsonLd } from '@/components/JsonLd'
import { AgentsTeaser, FinalCTABand, FourPillars, ProblemFraming, SocialProof, SolutionsTeaser, TrustBar, WhatDoesProppoDo, WhyChooseProppo } from '@/components/Sections'
import { pageMetadata } from '@/lib/seo'
import { HOME_FAQ } from '@/lib/faq'

// Server component: the sections are client components, but the page itself
// ships no extra JS and can export metadata.
export const metadata = pageMetadata('/')

export default function Home() {
  return (
    <>
      <PageJsonLd path="/" />
      <NavBar />
      <main>
        <Hero />
        <TrustBar />
        <ProblemFraming />
        <FourPillars />
        <WhatDoesProppoDo />
        <SolutionsTeaser />
        <LiveExamples />
        <AgentsTeaser />
        <WhyChooseProppo />
        <SocialProof />
        <FaqSection title={<>Questions owners <span className="italic text-brand-primary">ask us</span></>} items={HOME_FAQ} />
        <FinalCTABand />
      </main>
      <Footer />
      <span id="alert_wrap"></span>
    </>
  )
}
