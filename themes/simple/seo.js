import { siteConfig } from '@/lib/config'
import CONFIG from './config'

export const getSimpleSEOMeta = (meta, props, router) => {
  const { siteInfo, post, category, tag, page } = props
  const siteTitle = siteInfo?.title || siteConfig('TITLE') || ''
  const siteDescription = siteInfo?.description || ''
  const keyword = String(
    props.keyword || router?.query?.keyword || router?.query?.s || ''
  ).trim()
  const pageNumber = page || router?.query?.page
  const pageLabel =
    router.route.includes('/page/[page]') && Number(pageNumber) > 1
      ? `｜第 ${pageNumber} 页`
      : ''
  const titleFor = label => `${label}${pageLabel}｜${siteTitle}`
  const categoryDescriptions = siteConfig(
    'SIMPLE_CATEGORY_DESCRIPTIONS',
    {},
    CONFIG
  )

  switch (router.route) {
    case '/': {
      const tagline = siteConfig('SIMPLE_HOME_SEO_TAGLINE', '', CONFIG)
      return {
        ...meta,
        title: [siteTitle, tagline].filter(Boolean).join('｜'),
        description: siteDescription
      }
    }
    case '/archive':
    case '/page/[page]':
      return {
        ...meta,
        title: titleFor('文章'),
        description: `按时间浏览 ${siteTitle} 的文章，也可以按关键词、分类或标签查找。`
      }
    case '/category':
      return {
        ...meta,
        title: titleFor('文章分类'),
        description: `按主题浏览 ${siteTitle} 的文章。`
      }
    case '/category/[category]':
    case '/category/[category]/page/[page]':
      return {
        ...meta,
        title: titleFor(category),
        description:
          categoryDescriptions?.[category] ||
          `浏览 ${siteTitle} 在「${category}」分类下的文章。`
      }
    case '/tag':
      return {
        ...meta,
        title: titleFor('文章标签'),
        description: '从关键词查找感兴趣的文章。'
      }
    case '/tag/[tag]':
    case '/tag/[tag]/page/[page]':
      return {
        ...meta,
        title: titleFor(`标签「${tag}」`),
        description: `浏览 ${siteTitle} 与「${tag}」有关的文章。`
      }
    case '/search':
    case '/search/[keyword]':
    case '/search/[keyword]/page/[page]':
      return {
        ...meta,
        title: titleFor(keyword ? `搜索「${keyword}」` : '搜索文章'),
        description: keyword
          ? `在 ${siteTitle} 的文章中搜索「${keyword}」。`
          : `在 ${siteTitle} 的文章中搜索工作、学习与实践记录。`
      }
    case '/404':
    case '/500':
    case '/_error':
      return {
        ...meta,
        title: titleFor('页面未找到'),
        description: '链接可能已经变更，可以返回首页或搜索文章。'
      }
    case '/playbook/[slug]':
    case '/orders/lookup':
      return meta
    default:
      return post
        ? {
            ...meta,
            title: titleFor(post.title),
            description: post.summary || siteDescription
          }
        : meta
  }
}
