import { Suspense } from 'react'
import { render, screen } from '@testing-library/react'
import { LayoutSearch } from '@/themes/simple'

jest.mock('next/dynamic', () => loader => require('react').lazy(loader))
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/components/NotionPage', () => () => null)
jest.mock('@/components/Mark', () => () => {})
jest.mock('@/themes/simple/components/BlogItem', () => ({
  BlogItem: ({ post }) => <article>{post.title}</article>
}))
jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback) =>
    ({ POSTS_PER_PAGE: 12, POST_LIST_STYLE: 'page' })[key] ?? fallback
}))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    NOTION_CONFIG: {},
    locale: { SEARCH: { ARTICLES: '搜索文章' } }
  })
}))

it('renders the search field in the search page body, including with no results', async () => {
  render(
    <Suspense fallback={null}>
      <LayoutSearch keyword='' posts={[]} postCount={0} />
    </Suspense>
  )
  expect(
    await screen.findByRole('searchbox', { name: '搜索文章' })
  ).toBeVisible()
  expect(screen.queryByText('文章列表')).not.toBeInTheDocument()
  expect(screen.queryByText('0 篇文章')).not.toBeInTheDocument()
  expect(screen.queryByText('没有找到相关文章')).not.toBeInTheDocument()
})

it('treats a whitespace-only query as the initial search state', () => {
  render(
    <LayoutSearch
      keyword='  '
      posts={[]}
      postCount={0}
      tagOptions={[{ name: 'Python' }]}
    />
  )
  expect(screen.getByRole('link', { name: 'Python' })).toHaveAttribute(
    'href',
    '/search/Python'
  )
  expect(screen.queryByText('0 篇文章')).not.toBeInTheDocument()
})

it('shows query-specific counts and the empty state after searching', () => {
  render(<LayoutSearch keyword='missing' posts={[]} postCount={0} />)
  expect(
    screen.getByRole('heading', { name: '「missing」的搜索结果' })
  ).toBeVisible()
  expect(screen.getByText('0 篇文章')).toBeVisible()
  expect(screen.getByText('没有找到相关文章')).toBeVisible()
})

it('updates results when the query changes and returns to the initial state', () => {
  const { rerender } = render(
    <LayoutSearch keyword='missing' posts={[]} postCount={0} />
  )
  rerender(
    <LayoutSearch
      keyword='Python'
      posts={[{ id: 'one', title: 'Python record', slug: 'python-record' }]}
      postCount={1}
    />
  )
  expect(
    screen.getByRole('heading', { name: '「Python」的搜索结果' })
  ).toBeVisible()
  expect(screen.getByText('1 篇文章')).toBeVisible()
  expect(screen.getByText('Python record')).toBeVisible()
  expect(screen.queryByText('没有找到相关文章')).not.toBeInTheDocument()
  rerender(<LayoutSearch keyword='' posts={[]} postCount={0} />)
  expect(screen.queryByText('0 篇文章')).not.toBeInTheDocument()
  expect(screen.queryByText('「Python」的搜索结果')).not.toBeInTheDocument()
})
