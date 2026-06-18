const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

export default function sitemap() {
  const lastModified = new Date()

  const routes = [
    { path: '/', priority: 1, changeFrequency: 'daily' },
    { path: '/product/listing/all-products', priority: 0.9, changeFrequency: 'daily' },
    { path: '/product/listing/men', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/product/listing/women', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/product/listing/kids', priority: 0.8, changeFrequency: 'weekly' },
    { path: '/login', priority: 0.3, changeFrequency: 'monthly' },
    { path: '/register', priority: 0.3, changeFrequency: 'monthly' },
  ]

  return routes.map((route) => ({
    url: `${siteUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }))
}
