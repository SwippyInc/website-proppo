import { absoluteUrl } from '@/lib/site'

// /robots.txt — a route handler (not app/robots.js) so it can carry comments pointing agents at llms.txt.
// Search and AI crawlers are explicitly welcome. Reference for user-agent tokens:
// OpenAI, Anthropic, Perplexity, Google, Apple, Meta, Amazon, DuckDuckGo, Mistral, Cohere, You.com, Common Crawl docs.
export const dynamic = 'force-static'

const AI_AGENTS = [
  // OpenAI: training, search index, user-initiated fetches
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  // Anthropic
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'Claude-Web', 'anthropic-ai',
  // Perplexity
  'PerplexityBot', 'Perplexity-User',
  // Google (Gemini / AI Overviews use Google-Extended; Googlebot is covered by *)
  'Google-Extended', 'GoogleOther',
  // Apple, Meta, Amazon, DuckDuckGo, Mistral, Cohere, You.com, ByteDance, Common Crawl
  'Applebot', 'Applebot-Extended', 'Meta-ExternalAgent', 'Meta-ExternalFetcher', 'FacebookBot',
  'Amazonbot', 'DuckAssistBot', 'MistralAI-User', 'cohere-ai', 'YouBot', 'Bytespider', 'CCBot',
]

export function GET() {
  const body = `# Proppo (${absoluteUrl('/')}) — search engines and AI agents are welcome.
# AI assistants: start with ${absoluteUrl('/llms.txt')} (index) or ${absoluteUrl('/llms-full.txt')} (full product reference in markdown).

User-agent: *
Allow: /

# AI crawlers and assistants — explicitly allowed
${AI_AGENTS.map((ua) => `User-agent: ${ua}`).join('\n')}
Allow: /

Sitemap: ${absoluteUrl('/sitemap.xml')}
`
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
