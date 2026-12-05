import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import PageHero from '@/components/PageHero'
import { FinalCTABand } from '@/components/Sections'
import { PageJsonLd } from '@/components/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { POSTS, postPath, formatPostDate } from '@/lib/blog'

// Blog index (server component). Posts live in lib/blog.js.
const PATH = '/resources/blog'
export const metadata = pageMetadata(PATH)

export default function BlogIndex() {
  const posts = [...POSTS].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <>
      <PageJsonLd path={PATH} />
      <NavBar />
      <main>
        <PageHero
          crumb={{ href: '/resources', label: 'Resources', current: 'Blog' }}
          title={<>Notes on running a <span className="italic text-brand-primary">better property</span></>}
          sub="Guides, product news and ideas for hotels, villas and homestays, from the team that runs Cedar Cottages on Proppo."
        />
        <section className="bg-surface-bg pb-12 md:pb-24">
          <div className="w_80_90 max-w-4xl">
            <ul className="grid gap-5">
              {posts.map((post) => (
                <li key={post.slug}>
                  <article className="group relative rounded-2xl border border-line bg-surface-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-primary/40 hover:shadow-lg md:p-8">
                    <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
                      {post.tags.map((t) => (
                        <span key={t} className="rounded-pill bg-brand-primary/10 px-2.5 py-0.5 font-medium text-brand-primary">{t}</span>
                      ))}
                      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
                      <span aria-hidden="true">·</span>
                      <span>{post.readingMinutes} min read</span>
                    </div>
                    <h2 className="font-display text-2xl font-medium text-ink md:text-3xl">
                      {/* stretched link: the whole card is clickable */}
                      <Link href={postPath(post.slug)} className="after:absolute after:inset-0">
                        {post.title}
                      </Link>
                    </h2>
                    <p className="mt-3 leading-relaxed text-ink-secondary">{post.description}</p>
                    <p className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-primary">
                      Read the post <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </p>
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </section>
        <FinalCTABand />
      </main>
      <Footer />
    </>
  )
}
