import { generateLocalesSitemap } from '@/lib/utils/sitemapFields'

jest.mock('@/lib/db/SiteDataApi', () => ({ fetchGlobalAllData: jest.fn() }))
jest.mock('next-sitemap', () => ({ getServerSideSitemap: jest.fn() }))

it('lists public content and its taxonomies without search, private content or config pages', () => {
  const posts = [
    { type: 'Post', status: 'Published', slug: 'article/example', category: ['技术分享'], tags: ['Python'], publishDay: '2026-01-01', lastEditedDate: '2026-12-05' },
    { type: 'Page', status: 'Published', slug: 'guide', publishDay: '2026-01-02' },
    { type: 'Post', status: 'Published', slug: 'article/locked', password: 'protected' },
    { type: 'Post', status: 'Invisible', slug: 'article/unlisted' },
    { type: 'Post', status: 'Draft', slug: 'article/draft' },
    { type: 'Config', status: 'Published', slug: 'config' },
    { type: 'Menu', status: 'Published', slug: 'menu' }
  ]
  const fields = generateLocalesSitemap('https://example.com/', posts, '')
  const urls = fields.map(f => f.loc)
  expect(urls).toEqual(expect.arrayContaining([
    'https://example.com/article/example', 'https://example.com/guide',
    'https://example.com/category/%E6%8A%80%E6%9C%AF%E5%88%86%E4%BA%AB', 'https://example.com/tag/Python'
  ]))
  expect(urls.some(url => /search|rss\/|locked|unlisted|draft|config|menu/.test(url))).toBe(false)
  expect(fields.find(f => f.loc.endsWith('article/example')).lastmod).toBe('2026-12-05')
})
