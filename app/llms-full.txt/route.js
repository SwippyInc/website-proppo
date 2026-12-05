import { buildLlmsFullTxt } from '@/lib/llms'

// /llms-full.txt — the whole product knowledge base as a single markdown document, built at deploy time.
export const dynamic = 'force-static'

export function GET() {
  return new Response(buildLlmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
