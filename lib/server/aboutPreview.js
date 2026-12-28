export const ABOUT_PREVIEW_BRANCH = 'site/about-v123-20261227'
export const ABOUT_PREVIEW_PAGE_ID = '1b242cf4-579a-8108-a199-e999e19b8179'

export const ABOUT_PREVIEW_SUMMARY = '我是 Max，目前从事数字营销与官网运营。'

export const ABOUT_PREVIEW_PARAGRAPHS = [
  '这里记录工作与学习中的观察，也有对 AI、工具、代码和数学的探索。它们看起来各有方向，深入之后却总会遇到相近的问题。一个结论凭什么成立？我又如何知道自己真正理解了它？',
  '我愿意把这些追问留下来。实践会带来答案，也会暴露新的问题。隔一段时间再读，能看见一个判断从何而来，又如何被后来的经验改变。'
]

const normalizedId = value =>
  String(value || '')
    .replaceAll('-', '')
    .toLowerCase()

export const isAboutPreviewOverrideEnabled = (env = process.env) =>
  env.VERCEL_ENV === 'preview' &&
  env.VERCEL_GIT_COMMIT_REF === ABOUT_PREVIEW_BRANCH

export const isAboutPreviewPage = post =>
  post?.type === 'Page' &&
  post?.slug === 'about' &&
  normalizedId(post?.id) === normalizedId(ABOUT_PREVIEW_PAGE_ID)

const textBlock = (id, parentId, text) => ({
  value: {
    id,
    version: 1,
    type: 'text',
    properties: { title: [[text]] },
    format: {},
    parent_id: parentId,
    parent_table: 'block',
    alive: true
  }
})

export const createAboutPreviewBlockMap = () => {
  const firstParagraphId = '1b242cf4-579a-81a0-8001-000000000001'
  const secondParagraphId = '1b242cf4-579a-81a0-8001-000000000002'

  return {
    block: {
      [ABOUT_PREVIEW_PAGE_ID]: {
        value: {
          id: ABOUT_PREVIEW_PAGE_ID,
          version: 1,
          type: 'page',
          properties: { title: [['关于我']] },
          format: {},
          parent_id: '1b242cf4-579a-803b-be09-dc9641c67bd5',
          parent_table: 'collection',
          content: [firstParagraphId, secondParagraphId],
          alive: true
        }
      },
      [firstParagraphId]: textBlock(
        firstParagraphId,
        ABOUT_PREVIEW_PAGE_ID,
        ABOUT_PREVIEW_PARAGRAPHS[0]
      ),
      [secondParagraphId]: textBlock(
        secondParagraphId,
        ABOUT_PREVIEW_PAGE_ID,
        ABOUT_PREVIEW_PARAGRAPHS[1]
      )
    },
    collection: {},
    collection_view: {},
    collection_query: {},
    signed_urls: {}
  }
}

export const applyAboutPreviewPost = post => {
  if (!isAboutPreviewPage(post)) return post

  post.title = '关于我'
  post.summary = ABOUT_PREVIEW_SUMMARY
  post.blockMap = createAboutPreviewBlockMap()
  post.status = 'Invisible'
  return post
}

export const getAboutPreviewMenu = () => [
  { name: '首页', href: '/', show: true, type: 'Menu' },
  { name: '文章', href: '/archive', show: true, type: 'Menu' },
  { name: '关于我', href: '/about', show: true, type: 'Menu' }
]
