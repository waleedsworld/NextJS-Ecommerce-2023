const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default function robots() {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // Keep authenticated / transactional routes out of the index.
      disallow: ['/api/', '/admin-view/', '/account', '/cart', '/checkout', '/orders'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
