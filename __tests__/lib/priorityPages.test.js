jest.mock('p-limit', () => jest.fn())

jest.mock('@/lib/db/notion/getPostBlocks', () => ({
  fetchNotionPageBlocks: jest.fn(),
  getPageBlockCacheKey: jest.fn()
}))
jest.mock('@/lib/cache/cache_manager', () => ({
  getDataFromCache: jest.fn()
}))
jest.mock('@/lib/cache/build_session', () => ({
  getBuildSessionPath: jest.fn()
}))

const { getPriorityPages } = require('@/lib/build/prefetch')

const article = (number, overrides = {}) => ({
  id: String(number),
  slug: `article/post-${number}`,
  type: 'Post',
  status: 'Published',
  publishDate: `2026-01-${String(number).padStart(2, '0')}`,
  ...overrides
})

describe('article prerender coverage', () => {
  it('includes older public articles on a small site without reordering them', () => {
    const pages = Array.from({ length: 8 }, (_, index) => article(8 - index))
    pages[7].slug = 'article/math-1'

    expect(getPriorityPages(pages)).toEqual(pages)
  })

  it('excludes drafts, invisible entries, and non-article records', () => {
    const publicPost = article(1)
    expect(
      getPriorityPages([
        publicPost,
        article(2, { status: 'Draft' }),
        article(3, { status: 'Invisible' }),
        article(4, { type: 'Page' }),
        article(5, { type: 'Menu' })
      ])
    ).toEqual([publicPost])
  })

  it('preserves protected article metadata for the existing access boundary', () => {
    const locked = article(1, { password: 'protected' })
    expect(getPriorityPages([locked])).toEqual([locked])
    expect(locked.password).toBe('protected')
  })

  it('covers a twenty-article site but bounds a larger site to its existing priorities', () => {
    const pages = Array.from({ length: 21 }, (_, index) => article(index + 1))
    expect(getPriorityPages(pages.slice(0, 20))).toEqual(pages.slice(0, 20))
    expect(getPriorityPages(pages).map(page => page.id)).toEqual([
      '1', '2', '3', '4', '5', '21', '20', '19', '18', '17'
    ])
  })

  it('deduplicates page IDs and accepts an empty source', () => {
    const post = article(1)
    expect(getPriorityPages([post, { ...post }])).toEqual([post])
    expect(getPriorityPages()).toEqual([])
  })
})
