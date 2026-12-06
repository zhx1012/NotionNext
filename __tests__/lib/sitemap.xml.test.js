import fs from 'fs'
import { generateSitemapXml } from '@/lib/utils/sitemap.xml'
import { siteConfig } from '@/lib/config'

jest.mock('@/lib/config', () => ({
  siteConfig: jest.fn((key, defaultVal, extendConfig = {}) => {
    if (key === 'LINK' && extendConfig?.LINK) {
      return extendConfig.LINK
    }
    return defaultVal
  })
}))

describe('generateSitemapXml', () => {
  beforeEach(() => {
    siteConfig.mockClear()
  })

  it('does not generate invalid duplicated-domain URLs for external links', () => {
    const writeSpy = jest.spyOn(fs, 'writeFileSync').mockImplementation(() => {})

    generateSitemapXml({
      NOTION_CONFIG: {
        LINK: 'https://example.com/'
      },
      allPages: [
        {
          slug: '/hello-world',
          type: 'Post', status: 'Published',
          publishDay: '2026-02-20'
        },
        {
          slug: 'https://external.com/landing',
          type: 'Post', status: 'Published',
          publishDay: '2026-02-20'
        },
        {
          slug: 'https://example.com/internal/page',
          type: 'Page', status: 'Published',
          publishDay: 'invalid-date'
        }
      ]
    })

    expect(writeSpy).toHaveBeenCalledTimes(2)

    const xml = writeSpy.mock.calls[0][1]
    expect(xml).toContain('<loc>https://example.com/hello-world</loc>')
    expect(xml).toContain('<loc>https://example.com/internal/page</loc>')
    expect(xml).not.toContain('<loc>https://external.com/landing</loc>')
    expect(xml).not.toContain('https://example.com/https://external.com/landing')
    expect(xml).not.toContain('Invalid Date')

    writeSpy.mockRestore()
  })

  it('uses the same publication boundaries in static exports', () => {
    const writeSpy = jest.spyOn(fs, 'writeFileSync').mockImplementation(() => {})
    try {
      generateSitemapXml({ NOTION_CONFIG: { LINK: 'https://example.com' }, allPages: [
        { type: 'Post', status: 'Published', slug: 'article/public', category: ['技术分享'], tags: ['C++'] },
        { type: 'Post', status: 'Draft', slug: 'article/draft' },
        { type: 'Post', status: 'Invisible', slug: 'article/unlisted' },
        { type: 'Post', status: 'Published', slug: 'article/locked', password: 'protected' },
        { type: 'Menu', status: 'Published', slug: 'search' }
      ] })
      const xml = writeSpy.mock.calls[0][1]
      expect(xml).toContain('/article/public</loc>')
      expect(xml).toContain('/tag/C%2B%2B</loc>')
      expect(xml).not.toMatch(/article\/(draft|unlisted|locked)|\/search</)
    } finally { writeSpy.mockRestore() }
  })
})
