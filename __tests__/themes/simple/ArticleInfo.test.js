import { render, screen } from '@testing-library/react'
import ArticleInfo from '@/themes/simple/components/ArticleInfo'

jest.mock('@/lib/config', () => ({
  siteConfig: (key, fallback) =>
    ({
      LINK: 'https://example.com',
      AUTHOR: 'Max',
      SIMPLE_AUTHOR_LINK: '#',
      POST_TITLE_ICON: false
    })[key] ?? fallback
}))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    locale: { COMMON: { POST_TIME: '发布于', LAST_EDITED_TIME: '更新于' } }
  })
}))
jest.mock('@/components/NotionIcon', () => () => null)
jest.mock('next/link', () => ({
  __esModule: true,
  default: ({ href, children, ...props }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}))

const post = { id: 'example', type: 'Post', title: 'Example article' }

afterEach(() => {
  window.history.replaceState({}, '', '/')
})

it('links back to the complete article index', () => {
  window.history.replaceState({}, '', '/article/example')
  render(<ArticleInfo post={post} />)

  expect(screen.getByRole('link', { name: '返回文章列表' })).toHaveAttribute(
    'href',
    '/archive'
  )
})

it('uses SmartLink to preserve the article index filters on return', () => {
  const filters = new URLSearchParams({
    q: 'AI 工具',
    category: '技术分享',
    tag: '建站'
  })
  window.history.replaceState({}, '', `/article/example?${filters.toString()}`)
  render(<ArticleInfo post={post} />)

  const target = new URL(
    screen.getByRole('link', { name: '返回文章列表' }).href
  )
  expect(target.pathname).toBe('/archive')
  expect(Object.fromEntries(target.searchParams)).toEqual({
    q: 'AI 工具',
    category: '技术分享',
    tag: '建站'
  })
})
