import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Sparkles } from 'lucide-react'
import NavBar from '@/components/NavBar'
import Footer from '@/components/Footer'
import AgentChatMock from '@/components/AgentChatMock'
import { FinalCTABand } from '@/components/Sections'
import { JsonLd, PageJsonLd, ORG_ID } from '@/components/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { absoluteUrl } from '@/lib/site'
import { POSTS, getPost, postPath, formatPostDate, BLOG_AUTHOR } from '@/lib/blog'

// Blog post (server component, one static page per entry in lib/blog.js POSTS)
export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}
  const base = pageMetadata(postPath(slug))
  return {
    ...base,
    authors: [{ name: BLOG_AUTHOR }],
    openGraph: { ...base.openGraph, type: 'article', publishedTime: post.date, authors: [BLOG_AUTHOR], tags: post.tags },
  }
}

function Block({ block }) {
  switch (block.type) {
    case 'h2':
      return <h2 className="mt-12 font-display text-2xl font-medium text-ink md:text-3xl">{block.text}</h2>
    case 'ul':
      return (
        <ul className="mt-5 flex flex-col gap-2.5">
          {block.items.map((item) => (
            <li key={item} className="relative pl-6 leading-relaxed text-ink-secondary before:absolute before:left-1 before:top-[0.7em] before:h-1.5 before:w-1.5 before:rounded-full before:bg-brand-primary">
              {item}
            </li>
          ))}
        </ul>
      )
    case 'quote':
      return (
        <blockquote className="my-10 border-l-2 border-brand-primary pl-5 font-display text-xl italic leading-relaxed text-ink md:text-2xl">
          {block.text}
        </blockquote>
      )
    case 'callout':
      return (
        <aside className="my-8 rounded-2xl border border-brand-primary/30 bg-brand-primary/[0.05] p-5 md:p-6">
          <p className="flex items-center gap-2 font-semibold text-ink">
            <Sparkles size={16} className="text-brand-primary" aria-hidden="true" />
            {block.title}
          </p>
          <p className="mt-2 leading-relaxed text-ink-secondary">{block.text}</p>
        </aside>
      )
    default:
      return <p className="mt-5 text-[17px] leading-[1.75] text-ink-secondary">{block.text}</p>
  }
}

export default async function BlogPost({ params }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()
  const url = absoluteUrl(postPath(slug))
  // the chat illustration sits after the first "what it looks like" list
  const illustrateAfter = post.slug === 'run-your-property-from-your-ai-assistant' ? post.blocks.findIndex((b) => b.type === 'ul') : -1

  return (
    <>
      <PageJsonLd path={postPath(slug)} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          '@id': `${url}#article`,
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          author: { '@type': 'Organization', name: BLOG_AUTHOR, url: absoluteUrl('/') },
          publisher: { '@id': ORG_ID },
          mainEntityOfPage: { '@id': `${url}#webpage` },
          image: absoluteUrl('/opengraph-image'),
          keywords: post.tags.join(', '),
          inLanguage: 'en-IN',
        }}
      />
      <NavBar />
      <main className="bg-surface-bg">
        <article className="w_80_90 max-w-[720px] pt-28 pb-16 md:pt-40 md:pb-24">
          <nav aria-label="Breadcrumb" className="hero-in mb-6 flex items-center gap-1.5 text-sm text-ink-muted">
            <Link href="/resources/blog" className="inline-flex items-center gap-1 hover:text-brand-primary">
              <ArrowLeft size={14} aria-hidden="true" /> Blog
            </Link>
          </nav>
          <header className="hero-in">
            <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-ink-muted">
              {post.tags.map((t) => (
                <span key={t} className="rounded-pill bg-brand-primary/10 px-2.5 py-0.5 font-medium text-brand-primary">{t}</span>
              ))}
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{BLOG_AUTHOR}</span>
            </div>
            <h1 className="font-display text-[34px] font-medium leading-[1.1] text-ink md:text-[52px]">{post.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-ink-secondary">{post.description}</p>
          </header>
          <div className="mt-8 border-t border-line pt-2">
            {post.blocks.map((block, i) => (
              <div key={i}>
                <Block block={block} />
                {i === illustrateAfter && <AgentChatMock className="my-10" />}
              </div>
            ))}
          </div>
        </article>
        <FinalCTABand />
      </main>
      <Footer />
    </>
  )
}
