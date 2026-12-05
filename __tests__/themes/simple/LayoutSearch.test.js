import { Suspense } from 'react'
import { render, screen } from '@testing-library/react'
import { LayoutSearch } from '@/themes/simple'

jest.mock('next/dynamic', () => loader => require('react').lazy(loader))
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/components/NotionPage', () => () => null)
jest.mock('@/components/Mark', () => () => {})
jest.mock('@/themes/simple/components/BlogPostBar', () => () => null)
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
})
