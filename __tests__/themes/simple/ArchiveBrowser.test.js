import { fireEvent, render, screen } from '@testing-library/react'
import ArchiveBrowser from '@/themes/simple/components/ArchiveBrowser'

let mockQuery = {}
const mockReplace = jest.fn()

jest.mock('next/router', () => ({
  useRouter: () => ({ query: mockQuery, replace: mockReplace })
}))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ href, children, ...props }) => (
    <a href={typeof href === 'string' ? href : href.pathname} {...props}>
      {children}
    </a>
  )
}))

const posts = [
  {
    id: 'newest',
    href: '/article/newest',
    title: '工具实践',
    summary: '关于建站工具的记录',
    category: '技术分享',
    tags: ['工具', '建站'],
    publishDay: '2026-12-26',
    publishDate: '2026-12-26'
  },
  {
    id: 'other-tag',
    href: '/article/other-tag',
    title: '工具与代码',
    summary: '工具分类的实践',
    category: '技术分享',
    tags: ['工具'],
    publishDay: '2026-12-20',
    publishDate: '2026-12-20'
  },
  {
    id: 'other-category',
    href: '/article/other-category',
    title: '数学记录',
    summary: '学习中的数学问题',
    category: '学习笔记',
    tags: ['数学', '建站'],
    publishDay: '2026-12-12',
    publishDate: '2026-12-12'
  }
]

const options = {
  categoryOptions: [{ name: '技术分享' }, { name: '学习笔记' }],
  tagOptions: [{ name: '工具' }, { name: '建站' }, { name: '数学' }]
}

beforeEach(() => {
  mockQuery = {}
  mockReplace.mockClear()
})

it('applies query, category, and tag together and restores them from the URL', () => {
  mockQuery = { q: '工具', category: '技术分享', tag: '建站' }

  render(<ArchiveBrowser posts={posts} {...options} />)

  expect(screen.getByRole('searchbox')).toHaveValue('工具')
  expect(screen.getByRole('status')).toHaveTextContent('找到 1 篇文章')
  expect(screen.getByRole('heading', { name: '工具实践' })).toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: '工具与代码' })
  ).not.toBeInTheDocument()
  expect(
    screen.queryByRole('heading', { name: '数学记录' })
  ).not.toBeInTheDocument()
  expect(screen.getByRole('link', { name: '建站' })).toHaveAttribute(
    'aria-current',
    'true'
  )
})

it('updates the URL filters while preserving the other selected conditions', () => {
  mockQuery = { q: '工具', tag: '建站' }

  render(<ArchiveBrowser posts={posts} {...options} />)
  fireEvent.click(screen.getByRole('button', { name: /技术分享/ }))

  expect(mockReplace).toHaveBeenCalledWith(
    {
      pathname: '/archive',
      query: { q: '工具', category: '技术分享', tag: '建站' }
    },
    undefined,
    { shallow: true, scroll: false }
  )
})

it('submits a search term using the q query parameter', () => {
  render(<ArchiveBrowser posts={posts} {...options} />)
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: 'Excel' }
  })
  fireEvent.submit(screen.getByRole('search'))

  expect(mockReplace).toHaveBeenCalledWith(
    { pathname: '/archive', query: { q: 'Excel' } },
    undefined,
    { shallow: true, scroll: false }
  )
})

it('lets readers recover from an empty result set', () => {
  mockQuery = { q: 'no matching record' }

  render(<ArchiveBrowser posts={posts} {...options} />)
  fireEvent.click(screen.getByRole('button', { name: /查看全部文章/ }))

  expect(
    screen.getByRole('heading', { name: '未找到匹配的文章' })
  ).toBeInTheDocument()
  expect(mockReplace).toHaveBeenCalledWith(
    { pathname: '/archive', query: {} },
    undefined,
    { shallow: true, scroll: false }
  )
})

it('clears the visible search input when the URL search filter is cleared', () => {
  mockQuery = { q: '工具' }
  const { rerender } = render(<ArchiveBrowser posts={posts} {...options} />)

  mockQuery = {}
  rerender(<ArchiveBrowser posts={posts} {...options} />)

  expect(screen.getByRole('searchbox')).toHaveValue('')
})
