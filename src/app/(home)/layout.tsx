import { SearchBox } from '@/components/search-form'
import { WelcomeNote } from '@/components/welcome-note'

/**
 * Shared by the cached home page and the dynamic search route. The search box
 * sits here, not in either page, so it keeps its state (and any keystrokes typed
 * while a navigation is in flight) when the URL moves between `/` and `/?q=…`,
 * which next.config.ts rewrites to different routes.
 */
export default function HomeLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <SearchBox />
      <WelcomeNote />
      {children}
    </div>
  )
}
