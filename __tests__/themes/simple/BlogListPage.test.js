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
  BlogItem: ({
    post,
    featured = false,
    homeRow = false,
    headingLevel = 'h2'
  }) => {
    const Title = headingLevel === 'h3' ? 'h3' : 'h2'
    return (
      <article
        data-featured={featured ? 'true' : 'false'}
        data-home-row={homeRow ? 'true' : 'false'}
      >
        <Title>{post.title}</Title>
      </article>
    )
  }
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
  expect(screen.getByRole('link', { name: /下一页/ })).toHaveAttribute(
    'href',
    '/search/Python/page/2'
  )
})

it('only links to the previous page at the end and preserves a search query', () => {
  asPath = '/search/page/2?s=C%2B%2B'
  query = { s: 'C++' }
  render(<BlogListPage page={2} posts={[]} postCount={4} />)
  expect(screen.getAllByRole('link')).toHaveLength(1)
  expect(screen.getByRole('link', { name: /上一页/ })).toHaveAttribute(
    'href',
    '/search/?s=C%2B%2B'
  )
})

it('marks the first home item as featured without changing the post count', () => {
  const posts = [
    { id: 'first', title: 'First post' },
    { id: 'second', title: 'Second post' }
  ]

  render(
    <BlogListPage
      posts={posts}
      postCount={3}
      featuredFirst
      homeFeed
      itemHeadingLevel='h3'
    />
  )

  const articles = screen.getAllByRole('article')
  expect(articles).toHaveLength(2)
  expect(articles[0]).toHaveAttribute('data-featured', 'true')
  expect(articles[1]).toHaveAttribute('data-featured', 'false')
  expect(articles[0]).toHaveAttribute('data-home-row', 'false')
  expect(articles[1]).toHaveAttribute('data-home-row', 'true')
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2)
  expect(screen.getByRole('link', { name: /下一页/ })).toBeInTheDocument()
})

it('does not repeat the featured item on later pages', () => {
  render(
    <BlogListPage
      page={2}
      posts={[{ id: 'third', title: 'Third post' }]}
      postCount={3}
      featuredFirst
      homeFeed
      itemHeadingLevel='h3'
    />
  )

  expect(screen.getByRole('article')).toHaveAttribute('data-featured', 'false')
  expect(screen.getByRole('article')).toHaveAttribute('data-home-row', 'true')
  expect(
    screen.getByRole('heading', { level: 3, name: 'Third post' })
  ).toBeInTheDocument()
})
