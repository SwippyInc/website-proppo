import { buildLlmsTxt } from '@/lib/llms'

// /llms.txt — the site index for AI assistants and agents (https://llmstxt.org), built at deploy time.
export const dynamic = 'force-static'

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
