/** @jest-environment node */
import { getStaticProps } from '@/pages/index'
import { fetchGlobalAllData } from '@/lib/db/SiteDataApi'

jest.mock('@/blog.config', () => ({
  THEME: 'simple',
  NEXT_REVALIDATE_SECOND: 60
}))
jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback, config = {}) => config[key] ?? fallback
}))
jest.mock('@/lib/db/SiteDataApi', () => ({
  fetchGlobalAllData: jest.fn(),
  cleanPostSummaries: posts => posts,
  getPostBlocks: jest.fn()
}))
jest.mock('@/lib/db/pagePropsPruner', () => ({
  prunePagePropsForRoute: jest.fn()
}))
jest.mock('@/lib/utils/publicPost', () => ({
  getPublicPostBlockMap: jest.fn()
}))
jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  formatNotionBlock: jest.fn()
}))
jest.mock('@/lib/utils/notion.util', () => ({
  adapterNotionBlockMap: jest.fn()
}))
jest.mock('@/lib/utils/robots.txt', () => ({ generateRobotsTxt: jest.fn() }))
jest.mock('@/lib/utils/rss', () => ({
  generateRss: jest.fn(),
  shouldGenerateRssForLocale: () => false
}))
jest.mock('@/lib/utils/sitemap.xml', () => ({ generateSitemapXml: jest.fn() }))
jest.mock('@/lib/utils/redirect', () => ({ generateRedirectJson: jest.fn() }))
jest.mock('@/lib/plugins/algolia', () => ({ checkDataFromAlgolia: jest.fn() }))
jest.mock('@/themes/theme', () => ({ DynamicLayout: () => null }))
jest.mock('p-limit', () => ({
  __esModule: true,
  default: () => task => task()
}))

const originalSiteMode = process.env.NEXT_PUBLIC_SITE_MODE
const originalLifecycle = process.env.npm_lifecycle_event
const posts = Array.from({ length: 13 }, (_, index) => ({
  id: `post-${index + 1}`,
  title: `Record ${index + 1}`,
  type: 'Post',
  status: 'Published',
  publishDate: Date.UTC(2026, 11, index + 1)
}))

const prepareData = (config = {}) => {
  fetchGlobalAllData.mockResolvedValue({
    allPages: posts,
    latestPosts: [],
    NOTION_CONFIG: {
      THEME: 'simple',
      POST_LIST_STYLE: 'page',
      POSTS_PER_PAGE: 12,
      ...config
    }
  })
}

beforeEach(() => {
  delete process.env.NEXT_PUBLIC_SITE_MODE
  process.env.npm_lifecycle_event = 'test'
  prepareData()
})

afterEach(() => {
  if (originalSiteMode === undefined) delete process.env.NEXT_PUBLIC_SITE_MODE
  else process.env.NEXT_PUBLIC_SITE_MODE = originalSiteMode
  if (originalLifecycle === undefined) delete process.env.npm_lifecycle_event
  else process.env.npm_lifecycle_event = originalLifecycle
})

it('sorts all Simple homepage posts before taking the first page', async () => {
  const { props } = await getStaticProps({ locale: 'zh-CN' })

  expect(props.posts).toHaveLength(12)
  expect(props.posts.slice(0, 4).map(post => post.id)).toEqual([
    'post-13',
    'post-12',
    'post-11',
    'post-10'
  ])
  expect(posts.map(post => post.id)).toEqual(
    Array.from({ length: 13 }, (_, index) => `post-${index + 1}`)
  )
})

it('keeps the original first-page order for other themes', async () => {
  prepareData({ THEME: 'example' })
  const { props } = await getStaticProps({ locale: 'zh-CN' })

  expect(props.posts).toEqual(posts.slice(0, 12))
})

it('keeps all posts in scroll mode for the Simple homepage', async () => {
  prepareData({ POST_LIST_STYLE: 'scroll' })
  const { props } = await getStaticProps({ locale: 'zh-CN' })

  expect(props.posts).toHaveLength(13)
  expect(props.posts[0].id).toBe('post-13')
})

it.each(['seo', 'starter'])(
  'preserves the %s site homepage data order',
  async mode => {
    process.env.NEXT_PUBLIC_SITE_MODE = mode
    const { props } = await getStaticProps({ locale: 'zh-CN' })

    expect(props.posts).toEqual(posts.slice(0, 12))
  }
)
