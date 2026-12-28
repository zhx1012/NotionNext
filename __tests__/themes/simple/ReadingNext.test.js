import { render, screen } from '@testing-library/react'
import ReadingNext, {
  getReadingLinks
} from '@/themes/simple/components/ReadingNext'

jest.mock('@/lib/config', () => ({ siteConfig: () => true }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: { COMMON: { RELATE_POSTS: '相关文章' } } })
}))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ children, passHref, ...props }) => <a {...props}>{children}</a>
}))

const current = { id: 'current', title: '当前文章', href: '/article/current' }
const previous = {
  id: 'previous',
  title: '上一篇记录',
  href: '/article/Existing_Case'
}
const related = Array.from({ length: 4 }, (_, i) => ({
  id: `post-${i}`,
  title: `相关记录${i}`,
  slug: `article/topic-${i}`
}))

it('removes the current post, duplicate aliases and adjacent posts from recommendations', () => {
  const links = getReadingLinks({
    post: current,
    prev: previous,
    next: { ...current },
    recommendPosts: [
      { ...previous, href: '/legacy-alias' },
      { ...previous, id: 'another-id' },
      ...related
    ]
  })
  expect(links.previous.href).toBe('/article/Existing_Case')
  expect(links.following).toBeNull()
  expect(links.related.map(p => p.title)).toEqual([
    '相关记录0',
    '相关记录1',
    '相关记录2'
  ])
})

it('does not expose protected, unpublished, or unusable suggestions', () => {
  render(
    <ReadingNext
      post={current}
      prev={current}
      next={current}
      recommendPosts={[
        {
          id: 'locked',
          title: 'Protected title',
          slug: 'locked',
          password: 'protected'
        },
        { id: 'draft', title: 'Draft title', slug: 'draft', status: 'Draft' },
        { id: 'broken', title: 'Missing link' }
      ]}
    />
  )
  expect(screen.queryByRole('link')).not.toBeInTheDocument()
  expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  expect(screen.queryByText('Protected title')).not.toBeInTheDocument()
})

it('keeps a single adjacent post once and encodes topic links', () => {
  render(
    <ReadingNext
      post={{ ...current, tags: ['A/B'] }}
      prev={previous}
      next={previous}
      recommendPosts={related}
    />
  )
  expect(screen.getAllByText('上一篇记录')).toHaveLength(1)
  expect(screen.getByRole('link', { name: '全部文章' })).toHaveAttribute(
    'href',
    '/archive'
  )
  expect(screen.getByRole('link', { name: '#A/B' })).toHaveAttribute(
    'href',
    '/tag/A%2FB'
  )
  expect(screen.getByRole('link', { name: '相关记录0' })).toHaveAttribute(
    'href',
    '/article/topic-0'
  )
})
