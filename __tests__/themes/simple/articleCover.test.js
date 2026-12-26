import { existsSync } from 'node:fs'
import path from 'node:path'
import { getArticleCoverPath } from '@/themes/simple/articleCover'
import CONFIG from '@/themes/simple/config'

const publishedArticleSlugs = [
  'excel-message-ai-organizer',
  'mi8-internal-service-node',
  'blog-publishing-discovery-check',
  'notionnext-initial-html',
  'python-fer-real-time-emotion-detection',
  'ADXRay-Video-Automatic-Downloader',
  'Python-Automation-Clip-Script',
  'Simple-Sitemap-Generation-Code',
  'captcha_bypass',
  'math-1',
  'Bitwise-XOR',
  'JS-Hook'
]

it('enables Notion page covers by default while preserving environment overrides', () => {
  expect(CONFIG.SIMPLE_POST_COVER_ENABLE).toBe(
    process.env.NEXT_PUBLIC_SIMPLE_POST_COVER_ENABLE ?? true
  )
})

it('gives each published article its own existing local illustration', () => {
  const coverPaths = publishedArticleSlugs.map(slug =>
    getArticleCoverPath({ slug: 'article/' + slug })
  )

  expect(coverPaths.every(Boolean)).toBe(true)
  expect(new Set(coverPaths).size).toBe(publishedArticleSlugs.length)
  expect(
    coverPaths.every(coverPath =>
      existsSync(path.join(process.cwd(), 'public', coverPath.slice(1)))
    )
  ).toBe(true)
})

it('normalizes article slugs without changing the dedicated artwork', () => {
  expect(getArticleCoverPath({ slug: 'article/Bitwise-XOR' })).toBe(
    '/images/article-covers/math_ldpv.svg'
  )
})
