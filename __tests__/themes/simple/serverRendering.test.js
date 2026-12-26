/** @jest-environment node */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import Loadable from 'next/dist/shared/lib/loadable.shared-runtime'
import { DynamicLayout, getBaseLayoutByTheme } from '@/themes/theme'
import { BlogItem } from '@/themes/simple/components/BlogItem'

jest.unmock('next/dynamic')
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('next/config', () => () => ({
  publicRuntimeConfig: { THEMES: ['simple', 'example'] }
}))
jest.mock('@/components/NotionPage', () => {
  const MockNotionPage = ({ post }) => <div>{post?.testBody}</div>
  MockNotionPage.displayName = 'MockNotionPage'
  return MockNotionPage
})
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/lib/global', () => ({
  getGlobalSnapshot: () => ({
    NOTION_CONFIG: { AUTHOR: 'Max', SIMPLE_POST_COVER_ENABLE: true }
  }),
  useGlobal: () => ({
    onLoading: false,
    fullWidth: false,
    NOTION_CONFIG: {},
    locale: {
      ...require('@/lib/lang/en-US').default,
      COMMON: {
        ...require('@/lib/lang/en-US').default.COMMON,
        ARTICLE_LOCK_TIPS: 'Locked article',
        SUBMIT: 'Submit'
      }
    }
  })
}))

const post = {
  id: 'public-post',
  href: '/article/public-post',
  slug: 'article/public-post',
  title: 'Public article title',
  summary: 'Public article summary',
  toc: [{ id: 'private-heading', text: 'Protected outline', indentLevel: 0 }],
  testBody: 'Public article body',
  type: 'Post',
  publishDate: '2026-12-05',
  publishDay: '2026-12-05',
  lastEditedDay: '2026-12-05'
}

beforeAll(async () => {
  // Match Next's server preload before the first page render. Calling preload
  // after rendering would hide a layout created too late inside a component.
  await Loadable.preloadAll()
})

function renderPage(layoutName, props) {
  const Base = getBaseLayoutByTheme('simple')
  return renderToStaticMarkup(
    <Base {...props}>
      <DynamicLayout theme='simple' layoutName={layoutName} {...props} />
    </Base>
  )
}

it('places the home sidebar beside the article feed', () => {
  const html = renderPage('LayoutIndex', {
    from: 'index',
    posts: [post],
    postCount: 1
  })

  expect(html).toContain('class="simple-home-content"')
  expect(html).toContain('class="simple-home-sidebar"')
  expect(html).toContain('simple-layout-home')
  expect(html).not.toContain('id="right-sidebar"')
})

it('renders a local illustration for selected coverless articles', () => {
  const featuredPost = {
    ...post,
    slug: 'article/mi8-internal-service-node',
    pageCoverThumbnail: 'https://images.example.com/default-cover.jpg'
  }
  const homeHtml = renderPage('LayoutIndex', {
    from: 'index',
    posts: [featuredPost],
    postCount: 1
  })
  const articleHtml = renderPage('LayoutSlug', {
    post: featuredPost,
    lock: false
  })

  expect(homeHtml).toContain('/images/article-covers/mobile-app_aftb.svg')
  expect(articleHtml).toContain('/images/article-covers/mobile-app_aftb.svg')
  expect(homeHtml).toContain('data-art-cover="true"')
  expect(articleHtml).toContain('data-art-cover="true"')
  expect(homeHtml).not.toContain('default-cover.jpg')
  expect(articleHtml).not.toContain('default-cover.jpg')
})

it('renders the newest article illustration on the homepage and article page', () => {
  const featuredPost = {
    ...post,
    slug: 'article/excel-message-ai-organizer',
    pageCoverThumbnail: 'https://images.example.com/default-cover.jpg'
  }
  const homeHtml = renderPage('LayoutIndex', {
    from: 'index',
    posts: [featuredPost],
    postCount: 1
  })
  const articleHtml = renderPage('LayoutSlug', {
    post: featuredPost,
    lock: false
  })

  expect(homeHtml).toContain(
    '/images/article-covers/excel-message-ai-organizer.svg'
  )
  expect(articleHtml).toContain(
    '/images/article-covers/excel-message-ai-organizer.svg'
  )
  expect(homeHtml).toContain('data-art-cover="true"')
  expect(articleHtml).toContain('data-art-cover="true"')
  expect(homeHtml).not.toContain('default-cover.jpg')
  expect(articleHtml).not.toContain('default-cover.jpg')
})

it('uses a Notion page cover for a future post without a local mapping', () => {
  const futurePost = {
    ...post,
    slug: 'article/future-notion-cover',
    pageCoverThumbnail: 'https://images.example.com/future-cover.png'
  }
  const homeHtml = renderPage('LayoutIndex', {
    from: 'index',
    posts: [futurePost],
    postCount: 1
  })
  const articleHtml = renderPage('LayoutSlug', {
    post: futurePost,
    lock: false
  })
  const homeRowHtml = renderToStaticMarkup(
    <BlogItem post={futurePost} homeRow />
  )

  expect(homeHtml).toContain('https://images.example.com/future-cover.png')
  expect(articleHtml).toContain('https://images.example.com/future-cover.png')
  expect(homeRowHtml).not.toContain(
    'https://images.example.com/future-cover.png'
  )
})

it('includes the article link and summary in the first server response', () => {
  const html = renderPage('LayoutIndex', { posts: [post], postCount: 1 })
  expect(html).toContain('href="/article/public-post"')
  expect(html).toContain('Public article title')
  expect(html).toContain('Public article summary')
  expect(html).not.toContain('opacity-0 translate-y-16')
})

it.each([
  { featured: false, homeRow: false },
  { featured: true, homeRow: false },
  { featured: false, homeRow: true }
])('keeps article and tag links in each list presentation %o', presentation => {
  const html = renderToStaticMarkup(
    <BlogItem
      post={{ ...post, category: '技术分享', tags: ['Termux'] }}
      {...presentation}
    />
  )

  expect(html).toContain('href="/article/public-post"')
  expect(html).toContain('href="/tag/Termux"')
  expect(html).toContain('dateTime="2026-12-05"')
  expect(html.includes('simple-post-category')).toBe(true)
  expect(html.includes('simple-post-home-row-category')).toBe(
    presentation.homeRow
  )
  expect(html.includes('class="simple-read-link"')).toBe(
    !presentation.featured && !presentation.homeRow
  )
})

it('includes a public article title and body before browser scripts run', () => {
  const html = renderPage('LayoutSlug', { post, lock: false })
  expect(html).toContain('Public article title')
  expect(html).toContain('Public article body')
  expect(html).toMatch(/<h1>.*Public article title.*<\/h1>/)
})

it('renders the lock without revealing protected content', () => {
  const html = renderPage('LayoutSlug', {
    post,
    lock: true,
    next: { title: 'Hidden continuation', href: '/next' }
  })
  expect(html).toContain('Locked article')
  expect(html).not.toContain('Public article body')
  expect(html).not.toContain('Public article title')
  expect(html).not.toContain('本文目录')
  expect(html).not.toContain('Protected outline')
  expect(html).not.toContain('Hidden continuation')
})

it('includes continuation links in the initial article HTML without duplicate destinations', () => {
  const next = {
    id: 'next',
    title: 'Next public article',
    href: '/article/Existing_Case'
  }
  const html = renderPage('LayoutSlug', {
    post,
    lock: false,
    next,
    recommendPosts: [next]
  })
  expect(html).toContain('接着读一篇')
  expect(html.match(/href="\/article\/Existing_Case"/g)).toHaveLength(1)
})
