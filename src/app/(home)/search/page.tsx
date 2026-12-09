import { Results } from '@/components/home-results'
import { ResultsLoading } from '@/components/loading'
import { pageNumber, parseSearchParams, stringifySearchParams } from '@/lib/search-params'
import { Suspense } from 'react'

/**
 * Search and paged browse. Requests reach this route through the `/?…` rewrites
 * in next.config.ts, so the URL in the address bar stays `/?q=…`. Reading
 * searchParams keeps it dynamic: every query is its own result.
 */
export default async function SearchPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseSearchParams(await searchParams)
  const page = pageNumber(filters.page)
  // A key that changes with the query resets the boundary, so the skeleton
  // shows on every navigation instead of holding the previous results.
  const key = `${stringifySearchParams(filters)}#${page}`

  return (
    <Suspense key={key} fallback={<ResultsLoading />}>
      <Results filters={filters} page={page} />
    </Suspense>
  )
}
