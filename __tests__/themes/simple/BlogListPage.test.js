import { render, screen } from '@testing-library/react'
import BlogListPage from '@/themes/simple/components/BlogListPage'

let asPath = '/search/Python'
let query = {}

jest.mock('next/router', () => ({ useRouter: () => ({ asPath, query }) }))
jest.mock('@/lib/global', () => ({ useGlobal: () => ({ NOTION_CONFIG: {} }) }))
jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback) => (key === 'POSTS_PER_PAGE' ? 2 : fallback)
}))
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/themes/simple/components/BlogItem', () => ({
  BlogItem: ({ post }) => <article>{post.title}</article>
}))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ href, children }) => (
    <a
      href={
        href.pathname +
        (href.query.s ? `?s=${encodeURIComponent(href.query.s)}` : '')
      }
    >
      {children}
    </a>
  )
}))

beforeEach(() => {
  asPath = '/search/Python'
  query = {}
})

it.each([0, 1, 2])(
  'has no pagination links for %i results on one page',
  postCount => {
    render(<BlogListPage posts={[]} postCount={postCount} />)
    expect(screen.queryAllByRole('link')).toHaveLength(0)
  }
)

it('only links to the next page from the first page', () => {
  render(<BlogListPage posts={[]} postCount={5} />)
  expect(screen.getAllByRole('link')).toHaveLength(1)
  expect(screen.getByRole('link', { name: /OLDER POSTS/ })).toHaveAttribute(
    'href',
    '/search/Python/page/2'
  )
})

it('only links to the previous page at the end and preserves a search query', () => {
  asPath = '/search/page/2?s=C%2B%2B'
  query = { s: 'C++' }
  render(<BlogListPage page={2} posts={[]} postCount={4} />)
  expect(screen.getAllByRole('link')).toHaveLength(1)
  expect(screen.getByRole('link', { name: /NEWER POSTS/ })).toHaveAttribute(
    'href',
    '/search/?s=C%2B%2B'
  )
})
