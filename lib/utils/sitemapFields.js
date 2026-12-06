import BLOG from '@/blog.config'
import { buildSitemapLoc, normalizeSitemapBaseUrl, normalizeSitemapLocale, toSitemapDateString } from '@/lib/sitemap-utils'

/** Shared by the live sitemap route and static exports. */
export function generateLocalesSitemap(link, allPages, locale) {
  const baseUrl = normalizeSitemapBaseUrl(link)
  const localePrefix = normalizeSitemapLocale(locale)
  const dateNow = toSitemapDateString(new Date())
  const locFor = slug => buildSitemapLoc({ baseUrl, locale: localePrefix, slug })
  const defaults = ['', 'archive', 'category', 'tag'].map(slug => ({
    loc: locFor(slug), lastmod: dateNow, changefreq: 'daily', priority: '0.7'
  }))
  const pages = (allPages || []).filter(post =>
    post.status === BLOG.NOTION_PROPERTY_NAME.status_publish && !post.password &&
    [BLOG.NOTION_PROPERTY_NAME.type_post, BLOG.NOTION_PROPERTY_NAME.type_page].includes(post.type)
  )
  const content = pages.filter(post => post.slug && !post.slug.startsWith('#')).map(post => ({
    loc: locFor(post.slug),
    lastmod: toSitemapDateString(post.lastEditedDate || post.lastEditedTime || post.publishDay, dateNow),
    changefreq: 'daily', priority: '0.7'
  }))
  const asArray = value => Array.isArray(value) ? value : value ? [value] : []
  const taxonomies = ['category', 'tag'].flatMap(kind => {
    const values = new Set(pages.filter(post => post.type === BLOG.NOTION_PROPERTY_NAME.type_post)
      .flatMap(post => asArray(kind === 'category' ? post.category : post.tags)))
    return [...values].filter(Boolean).map(value => ({
      loc: locFor(`${kind}/${encodeURIComponent(value)}`), changefreq: 'weekly', priority: '0.6'
    }))
  })
  return [...new Map([...defaults, ...content, ...taxonomies].filter(field => field.loc)
    .map(field => [field.loc, field])).values()]
}
