import { render } from '@testing-library/react'
import SEO from '@/components/SEO'
import { siteConfig } from '@/lib/config'
import { useRouter } from 'next/router'

jest.mock('@/lib/config', () => ({ siteConfig: jest.fn() }))
jest.mock('next/router', () => ({ useRouter: jest.fn() }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: {
    NAV: { ARCHIVE: '归档', SEARCH: '搜索', PAGE_NOT_FOUND: '页面不存在' },
    COMMON: { CATEGORY: '分类', TAGS: '标签' }
  } })
}))

const siteInfo = { title: 'Blog', description: 'Notes', icon: '/icon.png', pageCover: '/cover.png' }
const renderRoute = (route, props = {}, query = {}) => {
  useRouter.mockReturnValue({ route, pathname: route, query, asPath: '/' })
  return render(<SEO siteInfo={siteInfo} {...props} />).container
}

beforeEach(() => {
  const config = { TITLE: 'Blog', LINK: 'https://example.com', AUTHOR: 'Max', LANG: 'zh-CN', FONT_URL: '' }
  siteConfig.mockImplementation((key, fallback) => config[key] ?? fallback)
})

describe('route indexing and canonical URLs', () => {
  it('uses a configured public share image consistently without changing the article URL', () => {
    const config = { TITLE: 'Blog', LINK: 'https://example.com', AUTHOR: 'Max', LANG: 'zh-CN', FONT_URL: '', SEO_IMAGE: '/images/social.png' }
    siteConfig.mockImplementation((key, fallback) => config[key] ?? fallback)
    const page = renderRoute('/article/[slug]', { post: { type: 'Post', status: 'Published', title: 'Article', slug: 'article/test', pageCoverThumbnail: 'https://www.notion.so/image/old-cover' } })
    const image = 'https://example.com/images/social.png'
    expect(page.querySelector('meta[property="og:image"]').content).toBe(image)
    expect(page.querySelector('meta[name="twitter:image"]').content).toBe(image)
    expect(JSON.parse(page.querySelector('script[type="application/ld+json"]').textContent).image).toBe(image)
    expect(page.querySelector('link[rel="canonical"]').href).toBe('https://example.com/article/test')
  })

  it('keeps the existing cover behavior when no share image is configured', () => {
    const page = renderRoute('/')
    expect(page.querySelector('meta[property="og:image"]').content).toBe('https://example.com/cover.png')
  })

  it('uses the server-provided search keyword before router hydration', () => {
    const page = renderRoute('/search/[keyword]', { keyword: 'Python' })
    expect(page.querySelector('title').textContent).toBe('Python | 搜索 | Blog')
    expect(page.querySelector('link[rel="canonical"]').href).toBe('https://example.com/search/Python')
    expect(page.querySelector('meta[name="robots"]').content).toBe('noindex, follow')
  })

  it.each(['/search', '/search/[keyword]', '/search/[keyword]/page/[page]'])(
    'keeps %s out of the search index', route => {
      const page = renderRoute(route, { keyword: 'Python', page: 2 })
      expect(page.querySelector('meta[name="robots"]').content).toBe('noindex, follow')
      expect(page.querySelector('script[type="application/ld+json"]')).toBeNull()
    }
  )

  it.each(['/404', '/500', '/_error'])(
    'does not canonicalize %s to the home page', route => {
      const page = renderRoute(route)
      expect(page.querySelector('meta[name="robots"]').content).toBe('noindex, follow')
      expect(page.querySelector('link[rel="canonical"]')).toBeNull()
      expect(page.querySelector('meta[property="og:url"]')).toBeNull()
      expect(page.querySelector('script[type="application/ld+json"]')).toBeNull()
    }
  )

  it.each([
    ['/category/[category]/page/[page]', { category: '技术分享', page: 2 }, 'category/%E6%8A%80%E6%9C%AF%E5%88%86%E4%BA%AB/page/2'],
    ['/tag/[tag]/page/[page]', { tag: 'Python', page: 3 }, 'tag/Python/page/3'],
    ['/search/[keyword]/page/[page]', { keyword: 'C++', page: 2 }, 'search/C%2B%2B/page/2']
  ])('gives %s its own canonical', (route, props, expected) => {
    const page = renderRoute(route, props)
    expect(page.querySelector('link[rel="canonical"]').href).toBe(`https://example.com/${expected}`)
    expect(page.querySelector('title').textContent).toContain(`第 ${props.page} 页`)
  })

  it('preserves a decoded keyword from the hydrated router', () => {
    const page = renderRoute('/search/[keyword]', {}, { keyword: 'C++' })
    expect(page.querySelector('title').textContent).toBe('C++ | 搜索 | Blog')
    expect(page.querySelector('link[rel="canonical"]').href).toBe('https://example.com/search/C%2B%2B')
  })

  it.each([{ password: 'protected' }, { status: 'Invisible' }])(
    'does not offer protected or unlisted articles for indexing', extra => {
      const page = renderRoute('/article/[slug]', { post: { type: 'Post', status: 'Published', title: 'Article', slug: 'article/test', ...extra } })
      expect(page.querySelector('meta[name="robots"]').content).toBe('noindex, follow')
      expect(page.querySelector('script[type="application/ld+json"]')).toBeNull()
    }
  )

  it('keeps public articles indexable and emits safe structured data', () => {
    const headline = 'Notes </script><script>alert(1)</script>'
    const page = renderRoute('/article/[slug]', { post: { type: 'Post', status: 'Published', title: headline, slug: 'article/test' } })
    expect(page.querySelector('meta[name="robots"]').content).toContain('index, follow')
    const data = page.querySelector('script[type="application/ld+json"]').textContent
    expect(data).not.toContain('</script>')
    expect(JSON.parse(data)['@type']).toBe('BlogPosting')
  })
})
