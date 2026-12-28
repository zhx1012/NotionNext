import { render } from '@testing-library/react'
import SEO from '@/components/SEO'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))
jest.mock('next/router', () => ({ useRouter: jest.fn() }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    theme: 'simple',
    locale: {
      NAV: { ARCHIVE: '归档', SEARCH: '搜索', PAGE_NOT_FOUND: '页面不存在' },
      COMMON: { CATEGORY: '分类', TAGS: '标签' }
    }
  })
}))

const siteInfo = {
  title: 'Max',
  description: '工作与学习中的观察和实践。',
  icon: '/icon.png',
  pageCover: '/cover.png'
}
const originalSiteMode = process.env.NEXT_PUBLIC_SITE_MODE
const post = {
  title: '完整文章标题',
  summary: '文章自己的摘要。',
  slug: 'article/example',
  type: 'Post',
  status: 'Published',
  publishDate: '2026-12-01T10:00:00Z',
  lastEditedTime: '2026-12-02T10:00:00Z'
}

const renderRoute = (route, props = {}, query = {}) => {
  useRouter.mockReturnValue({ route, query, asPath: '/' })
  return render(<SEO siteInfo={siteInfo} activeTheme='simple' {...props} />)
    .container
}

beforeEach(() => {
  delete process.env.NEXT_PUBLIC_SITE_MODE
  const config = {
    TITLE: 'Old configured title',
    LINK: 'https://example.com',
    AUTHOR: 'Max',
    LANG: 'zh-CN',
    FONT_URL: '',
    SIMPLE_HOME_SEO_TAGLINE: '工作与学习记录',
    SIMPLE_CATEGORY_DESCRIPTIONS: { 技术分享: '代码、工具与解决问题的过程。' }
  }
  siteConfig.mockImplementation(
    (key, fallback, themeConfig = {}) =>
      config[key] ?? themeConfig[key] ?? fallback
  )
})

afterEach(() => {
  if (originalSiteMode === undefined) {
    delete process.env.NEXT_PUBLIC_SITE_MODE
  } else {
    process.env.NEXT_PUBLIC_SITE_MODE = originalSiteMode
  }
})

it.each([
  ['/', {}, 'Max｜工作与学习记录', siteInfo.description],
  [
    '/archive',
    {},
    '文章｜Max',
    '按时间浏览 Max 的文章，也可以按关键词、分类或标签查找。'
  ],
  [
    '/page/[page]',
    { page: 2 },
    '文章｜第 2 页｜Max',
    '按时间浏览 Max 的文章，也可以按关键词、分类或标签查找。'
  ],
  ['/category', {}, '文章分类｜Max', '按主题浏览 Max 的文章。'],
  [
    '/category/[category]',
    { category: '技术分享' },
    '技术分享｜Max',
    '代码、工具与解决问题的过程。'
  ],
  [
    '/category/[category]/page/[page]',
    { category: '其他分类', page: 2 },
    '其他分类｜第 2 页｜Max',
    '浏览 Max 在「其他分类」分类下的文章。'
  ],
  ['/tag', {}, '文章标签｜Max', '从关键词查找感兴趣的文章。'],
  [
    '/tag/[tag]',
    { tag: 'Python' },
    '标签「Python」｜Max',
    '浏览 Max 与「Python」有关的文章。'
  ],
  [
    '/tag/[tag]/page/[page]',
    { tag: 'Python', page: 3 },
    '标签「Python」｜第 3 页｜Max',
    '浏览 Max 与「Python」有关的文章。'
  ],
  ['/search', {}, '搜索文章｜Max', '在 Max 的文章中搜索工作、学习与实践记录。'],
  [
    '/search/[keyword]',
    { keyword: 'Python' },
    '搜索「Python」｜Max',
    '在 Max 的文章中搜索「Python」。'
  ],
  [
    '/search/[keyword]/page/[page]',
    { keyword: 'Python', page: 2 },
    '搜索「Python」｜第 2 页｜Max',
    '在 Max 的文章中搜索「Python」。'
  ],
  ['/404', {}, '页面未找到｜Max', '链接可能已经变更，可以返回首页或搜索文章。'],
  ['/500', {}, '页面未找到｜Max', '链接可能已经变更，可以返回首页或搜索文章。'],
  [
    '/_error',
    {},
    '页面未找到｜Max',
    '链接可能已经变更，可以返回首页或搜索文章。'
  ],
  ['/[prefix]/[slug]', { post }, '完整文章标题｜Max', post.summary],
  [
    '/[prefix]',
    { post: { ...post, title: '关于我', slug: 'about', type: 'Page' } },
    '关于我｜Max',
    post.summary
  ]
])(
  'uses the Simple page title and copy for %s',
  (route, props, title, description) => {
    const page = renderRoute(route, props)
    expect(page.querySelector('title').textContent).toBe(title)
    expect(page.querySelector('meta[property="og:title"]').content).toBe(title)
    expect(page.querySelector('meta[name="twitter:title"]').content).toBe(title)
    if (description) {
      expect(page.querySelector('meta[name="description"]').content).toBe(
        description
      )
      expect(
        page.querySelector('meta[property="og:description"]').content
      ).toBe(description)
      expect(
        page.querySelector('meta[name="twitter:description"]').content
      ).toBe(description)
    }
  }
)

it('preserves canonical, social image, indexing rules and article dates', () => {
  const page = renderRoute('/[prefix]/[slug]', { post })
  expect(page.querySelector('link[rel="canonical"]').href).toBe(
    'https://example.com/article/example'
  )
  expect(page.querySelector('meta[property="og:image"]').content).toBe(
    'https://example.com/cover.png'
  )
  expect(page.querySelector('meta[name="robots"]').content).toContain(
    'index, follow'
  )
  expect(
    page.querySelector('meta[property="article:published_time"]').content
  ).toBe('2026-12-01T10:00:00.000Z')
  const data = JSON.parse(
    page.querySelector('script[type="application/ld+json"]').textContent
  )
  expect(data.publisher.name).toBe('Max')
  expect(data.dateModified).toBe('2026-12-02T10:00:00.000Z')
})

it('uses the site description when an article has no summary', () => {
  const page = renderRoute('/[prefix]/[slug]', {
    post: { ...post, summary: '' }
  })
  expect(page.querySelector('meta[name="description"]').content).toBe(
    siteInfo.description
  )
})

it('keeps an inherited list page query out of an article title', () => {
  const page = renderRoute('/[prefix]/[slug]', { post }, { page: '2' })
  expect(page.querySelector('title').textContent).toBe('完整文章标题｜Max')
})

it('keeps search noindex and resolves a keyword from the hydrated router', () => {
  const page = renderRoute('/search/[keyword]', {}, { keyword: 'C++' })
  expect(page.querySelector('title').textContent).toBe('搜索「C++」｜Max')
  expect(page.querySelector('link[rel="canonical"]').href).toBe(
    'https://example.com/search/C%2B%2B'
  )
  expect(page.querySelector('meta[name="robots"]').content).toBe(
    'noindex, follow'
  )
})

it('uses the explicitly resolved theme when a theme query changes the layout', () => {
  const page = renderRoute('/archive', { activeTheme: 'example' })
  expect(page.querySelector('title').textContent).toBe('归档 | Max')
  expect(page.querySelector('meta[name="description"]').content).toBe(
    siteInfo.description
  )
})

it.each([
  ['seo', 'Tangly SEO & GEO Lab'],
  ['starter', 'Tangly Launchpad · 一人公司商业工场']
])(
  'keeps the existing %s homepage branding with a Simple base theme',
  (mode, brand) => {
    process.env.NEXT_PUBLIC_SITE_MODE = mode
    const page = renderRoute('/')
    expect(page.querySelector('title').textContent).toContain(brand)
    expect(page.querySelector('meta[property="og:site_name"]').content).toBe(
      brand
    )
  }
)
