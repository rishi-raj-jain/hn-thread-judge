import { Results } from '@/components/home-results'
import { parseSearchParams } from '@/lib/search-params'

/**
 * The default index: `/` with no query string. It never reads searchParams, so
 * it is prerendered and served from the CDN. Any request that carries a search
 * or paging param is rewritten to ./search (see next.config.ts).
 *
 * It is regenerated hourly to pick up the corpus sync, and on demand by
 * /api/judge/[id] when a thread gets a new verdict.
 */
export const revalidate = 3600

export default function Page() {
  return <Results filters={parseSearchParams({})} page={1} strict />
}
