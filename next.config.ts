import type { NextConfig } from 'next'

/** Every query key the home page understands (see parseSearchParams). */
const HOME_QUERY_KEYS = ['q', 'type', 'by', 'since', 'sort', 'page']

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      // beforeFiles, so these win over the cached pages at the same paths. Only
      // requests without these params are served from the CDN cache.
      beforeFiles: [
        // `/` is prerendered. Search and paged browse go to the dynamic route.
        ...HOME_QUERY_KEYS.map((key) => ({ source: '/', has: [{ type: 'query' as const, key }], destination: '/search' })),
        // `/user/:by` is cached per user. Later pages go to the dynamic route.
        {
          source: '/user/:by',
          has: [{ type: 'query' as const, key: 'page', value: '(?<page>\\d+)' }],
          destination: '/user/:by/p/:page',
        },
      ],
    }
  },
}

export default nextConfig
