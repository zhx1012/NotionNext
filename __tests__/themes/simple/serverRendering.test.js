/** @jest-environment node */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import {
  LayoutArchive,
  LayoutBase,
  LayoutIndex,
  LayoutSlug
} from '@/themes/simple'
import { BlogItem } from '@/themes/simple/components/BlogItem'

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

function renderPage(layoutName, props) {
  const Layout =
    layoutName === 'LayoutIndex'
      ? LayoutIndex
      : layoutName === 'LayoutArchive'
        ? LayoutArchive
        : LayoutSlug
  return renderToStaticMarkup(
    <LayoutBase {...props}>
      <Layout {...props} />
    </LayoutBase>
  )
}

function collectElements(node) {
  return React.Children.toArray(node).flatMap(child => {
    if (!React.isValidElement(child)) {
      return []
    }

    return [child, ...collectElements(child.props.children)]
  })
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
  expect(html).not.toContain('simple-home-subscribe')
  expect(html).not.toContain('在阅读器里继续</h3>')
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

it('uses visible headings to decide whether article navigation is rendered', () => {
  const blankHeadingPost = {
    ...post,
    toc: [
      { id: 'empty-heading', text: '', indentLevel: 0 },
      { id: 'legacy-heading', text: '   ', indentLevel: 0 },
      { id: 'missing-heading-text', indentLevel: 0 }
    ]
  }
  const withoutVisibleHeadings = renderPage('LayoutSlug', {
    post: blankHeadingPost,
    lock: false
  })
  const withVisibleHeadings = renderPage('LayoutSlug', { post, lock: false })

  expect(withoutVisibleHeadings).not.toContain('simple-mobile-toc')
  expect(withoutVisibleHeadings).not.toContain('simple-sidebar-article')
  expect(withVisibleHeadings).toContain('simple-mobile-toc')
  expect(withVisibleHeadings).toContain(
    'class="simple-sidebar simple-sidebar-article"'
  )
})

it('renders the About page as a single-column page without post navigation or extras', () => {
  const aboutPost = {
    ...post,
    id: 'about',
    slug: 'about',
    title: '关于我',
    summary: '我是 Max，目前从事数字营销与官网运营。',
    type: 'Page',
    toc: [],
    testBody:
      '这里记录工作与学习中的观察，也有对 AI、工具、代码和数学的探索。它们看起来各有方向，深入之后却总会遇到相近的问题。一个结论凭什么成立？我又如何知道自己真正理解了它？\n\n我愿意把这些追问留下来。实践会带来答案，也会暴露新的问题。隔一段时间再读，能看见一个判断从何而来，又如何被后来的经验改变。'
  }
  const html = renderPage('LayoutSlug', {
    post: aboutPost,
    lock: false,
    customMenu: [{ name: '关于我', href: '/about', show: true }]
  })

  expect(html).toContain('simple-layout-about')
  expect(html).toContain('simple-article simple-about-page')
  expect(html).toContain('class="simple-about-header"')
  expect(html).toContain('class="simple-about-lead"')
  expect(html).toContain('关于我')
  expect(html).toContain('我是 Max，目前从事数字营销与官网运营。')
  expect(html).toContain('一个结论凭什么成立？我又如何知道自己真正理解了它？')
  expect(html).toContain(
    '我愿意把这些追问留下来。实践会带来答案，也会暴露新的问题。'
  )
  expect(html).toContain(
    '隔一段时间再读，能看见一个判断从何而来，又如何被后来的经验改变。'
  )
  expect(html).toContain('href="/about"')
  expect(html).not.toContain('id="right-sidebar"')
  expect(html).not.toContain('simple-article-location')
  expect(html).not.toContain('simple-article-cover')
  expect(html).not.toContain('simple-mobile-toc')
  expect(html).not.toContain('simple-share-options')
  expect(html).not.toContain('id="comment"')
})

it('keeps the comment component available for other Notion pages', () => {
  const page = { ...post, id: 'notes', slug: 'notes', type: 'Page' }
  const elements = collectElements(LayoutSlug({ post: page, lock: false }))

  expect(elements.some(element => element.props.frontMatter === page)).toBe(
    true
  )
})

it('renders the approved homepage copy without hero buttons or a duplicate byline', () => {
  const html = renderPage('LayoutIndex', { posts: [post], postCount: 1 })

  expect(html).toContain('你好，我是 Max。')
  expect(html).toContain(
    '记录工作与学习中的观察、思考和收获，也分享 AI、工具与开源项目实践。'
  )
  expect(html).not.toContain('simple-intro-byline')
  expect(html).not.toContain('simple-home-actions')
})

it('renders four recent homepage records in publish-date order', () => {
  const posts = [
    { ...post, id: 'old', publishDate: '2026-12-07', title: 'Old record' },
    { ...post, id: 'new', publishDate: '2026-12-26', title: 'New record' },
    {
      ...post,
      id: 'middle',
      publishDate: '2026-12-12',
      title: 'Middle record'
    },
    {
      ...post,
      id: 'second',
      publishDate: '2026-12-20',
      title: 'Second record'
    },
    { ...post, id: 'extra', publishDate: '2026-12-01', title: 'Extra record' }
  ]
  const html = renderPage('LayoutIndex', { posts, postCount: posts.length })

  expect(html).toContain('近期记录')
  expect(html).not.toContain('最新文章')
  expect((html.match(/class="simple-post(?: |")/g) || []).length).toBe(4)
  expect(html.indexOf('New record')).toBeLessThan(html.indexOf('Second record'))
  expect(html.indexOf('Second record')).toBeLessThan(
    html.indexOf('Middle record')
  )
  expect(html.indexOf('Middle record')).toBeLessThan(html.indexOf('Old record'))
  expect(html).not.toContain('Extra record')
})

it('renders the archive search and complete published record list', () => {
  const posts = [
    {
      ...post,
      id: 'archive-one',
      publishDate: '2026-12-26',
      publishDay: '2026-12-26',
      title: 'Archive one',
      summary: 'Archive summary one',
      category: '技术分享',
      tags: ['工具']
    },
    {
      ...post,
      id: 'archive-two',
      publishDate: '2026-12-12',
      publishDay: '2026-12-12',
      title: 'Archive two',
      summary: 'Archive summary two',
      category: '学习笔记',
      tags: ['数学']
    }
  ]
  const html = renderPage('LayoutArchive', {
    posts,
    categoryOptions: [{ name: '技术分享' }, { name: '学习笔记' }],
    tagOptions: [{ name: '工具' }, { name: '数学' }]
  })

  expect(html).toContain('>文章</h1>')
  expect(html).toContain('按时间浏览，也可以搜索或按主题查找。')
  expect(html).toContain('搜索标题、摘要、分类或标签')
  expect(html).toContain('Archive one')
  expect(html).toContain('Archive summary one')
  expect(html).toContain('Archive two')
  expect(html).toContain('Archive summary two')
  expect(html).toContain('2026 年 12 月')
  expect(html).toContain('按标签浏览')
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
