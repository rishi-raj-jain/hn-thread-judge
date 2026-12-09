import { UserPageBody } from '@/components/user-items'

/**
 * A user's first page. It reads only params, so it is rendered once on first
 * visit (ISR) and then served from the CDN. `?page=N` is rewritten to ./p/[page]
 * (see next.config.ts), since the cache here ignores the query string.
 *
 * Items reach the corpus through the hourly sync, so a day is fresh enough and
 * keeps regeneration to at most one write per visited user per day.
 */
export const revalidate = 86400

/** Empty on purpose: no users are prebuilt, each is rendered on first visit. */
export function generateStaticParams(): { by: string }[] {
  return []
}

export default async function UserPage({ params }: { params: Promise<{ by: string }> }) {
  const by = decodeURIComponent((await params).by)
  return <UserPageBody by={by} page={1} />
}
