import { UserPageBody } from '@/components/user-items'
import { pageNumber } from '@/lib/search-params'

/**
 * Later pages of a user's items, reached through the `/user/:by?page=N` rewrite
 * in next.config.ts. These are a long tail with little reuse, so they stay
 * dynamic rather than paying an ISR write per page.
 */
export const dynamic = 'force-dynamic'

export default async function UserPagedPage({ params }: { params: Promise<{ by: string; page: string }> }) {
  const { by, page } = await params
  return <UserPageBody by={decodeURIComponent(by)} page={pageNumber(page)} />
}
