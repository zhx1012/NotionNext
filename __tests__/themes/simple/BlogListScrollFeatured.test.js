import { fireEvent, render, screen } from '@testing-library/react'
import BlogListScroll from '@/themes/simple/components/BlogListScroll'

jest.mock('lodash.throttle', () => callback => callback)
jest.mock('@/lib/config', () => ({
  siteConfig: key => (key === 'POSTS_PER_PAGE' ? 2 : false)
}))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    NOTION_CONFIG: {},
    locale: { COMMON: { MORE: '更多', NO_MORE: '没有更多文章' } }
  })
}))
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

it('keeps the featured item once while showing more scroll-list posts', () => {
  const posts = [
    { id: 'first', title: 'First post' },
    { id: 'second', title: 'Second post' },
    { id: 'third', title: 'Third post' }
  ]

  render(
    <BlogListScroll
      posts={posts}
      featuredFirst
      homeFeed
      itemHeadingLevel='h3'
    />
  )

  expect(screen.getAllByRole('article')).toHaveLength(2)
  expect(screen.getAllByRole('article')[0]).toHaveAttribute(
    'data-featured',
    'true'
  )
  expect(screen.getAllByRole('article')[0]).toHaveAttribute(
    'data-home-row',
    'false'
  )
  expect(screen.getAllByRole('article')[1]).toHaveAttribute(
    'data-home-row',
    'true'
  )

  fireEvent.click(screen.getByRole('button', { name: '更多' }))

  expect(screen.getAllByRole('article')).toHaveLength(3)
  expect(screen.getAllByRole('article')[0]).toHaveAttribute(
    'data-featured',
    'true'
  )
  expect(screen.getAllByRole('article')[2]).toHaveAttribute(
    'data-home-row',
    'true'
  )
  expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
})
