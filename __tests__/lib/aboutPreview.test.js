import {
  ABOUT_PREVIEW_BRANCH,
  ABOUT_PREVIEW_PAGE_ID,
  ABOUT_PREVIEW_PARAGRAPHS,
  ABOUT_PREVIEW_SUMMARY,
  applyAboutPreviewPost,
  createAboutPreviewBlockMap,
  getAboutPreviewMenu,
  isAboutPreviewOverrideEnabled
} from '@/lib/server/aboutPreview'

describe('About Preview override', () => {
  it('only enables the override for the protected candidate branch', () => {
    expect(
      isAboutPreviewOverrideEnabled({
        VERCEL_ENV: 'preview',
        VERCEL_GIT_COMMIT_REF: ABOUT_PREVIEW_BRANCH
      })
    ).toBe(true)
    expect(
      isAboutPreviewOverrideEnabled({
        VERCEL_ENV: 'production',
        VERCEL_GIT_COMMIT_REF: ABOUT_PREVIEW_BRANCH
      })
    ).toBe(false)
    expect(
      isAboutPreviewOverrideEnabled({
        VERCEL_ENV: 'preview',
        VERCEL_GIT_COMMIT_REF: 'main'
      })
    ).toBe(false)
  })

  it('builds the approved two-paragraph Notion record map', () => {
    const blockMap = createAboutPreviewBlockMap()
    const root = blockMap.block[ABOUT_PREVIEW_PAGE_ID].value
    const paragraphs = root.content.map(id => blockMap.block[id].value)

    expect(root.type).toBe('page')
    expect(root.properties.title).toEqual([['关于我']])
    expect(paragraphs.map(block => block.properties.title[0][0])).toEqual(
      ABOUT_PREVIEW_PARAGRAPHS
    )
    expect(
      paragraphs.every(block => block.parent_id === ABOUT_PREVIEW_PAGE_ID)
    ).toBe(true)
  })

  it('updates only the existing About Page and keeps the production shape elsewhere', () => {
    const about = {
      id: ABOUT_PREVIEW_PAGE_ID,
      type: 'Page',
      slug: 'about',
      title: '关于',
      summary: '旧摘要'
    }
    const otherPage = {
      id: 'other',
      type: 'Page',
      slug: 'notes',
      title: '其他页面'
    }

    expect(applyAboutPreviewPost(about)).toBe(about)
    expect(about.title).toBe('关于我')
    expect(about.summary).toBe(ABOUT_PREVIEW_SUMMARY)
    expect(about.blockMap).toBeDefined()
    expect(applyAboutPreviewPost(otherPage)).toBe(otherPage)
    expect(otherPage.title).toBe('其他页面')
    expect(getAboutPreviewMenu().map(item => item.name)).toEqual([
      '首页',
      '文章',
      '关于我'
    ])
  })
})
