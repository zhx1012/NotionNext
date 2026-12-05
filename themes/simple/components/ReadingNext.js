import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'
import ArticleAround from './ArticleAround'
import RecommendPosts from './RecommendPosts'

// Keep source URLs unchanged; IDs also catch aliases pointing to the same post.
export function getReadingLinks({ post, prev, next, recommendPosts = [] }) {
  const ids = new Set(post?.id ? [post.id] : [])
  const hrefs = new Set(
    [post?.href, post?.slug && `/${post.slug}`].filter(Boolean)
  )
  const take = candidate => {
    const href = candidate?.href || (candidate?.slug && `/${candidate.slug}`)
    if (
      !href ||
      !candidate.title ||
      candidate.password ||
      (candidate.status && candidate.status !== 'Published') ||
      (candidate.id && ids.has(candidate.id)) ||
      hrefs.has(href)
    )
      return null
    if (candidate.id) ids.add(candidate.id)
    hrefs.add(href)
    return { ...candidate, href }
  }
  const previous = take(prev)
  const following = take(next)
  const related = (recommendPosts || []).map(take).filter(Boolean).slice(0, 3)
  return { previous, following, related }
}

export default function ReadingNext(props) {
  const { previous, following, related } = getReadingLinks(props)
  const showRelated =
    siteConfig('SIMPLE_ARTICLE_RECOMMEND_POSTS', null, CONFIG) &&
    related.length > 0
  const tags = props.post?.tags || []
  return (
    <div className='simple-reading-end'>
      {tags.length > 0 && (
        <nav className='simple-article-tags' aria-label='本文标签'>
          <span>继续探索</span>
          {tags.map(tag => (
            <SmartLink key={tag} href={`/tag/${encodeURIComponent(tag)}`}>
              #{tag}
            </SmartLink>
          ))}
        </nav>
      )}
      {(previous || following || showRelated) && (
        <section
          className='simple-reading-next'
          aria-labelledby='simple-reading-next-title'
        >
          <div className='simple-section-heading'>
            <h2 id='simple-reading-next-title'>接着读一篇</h2>
            <SmartLink href='/archive'>
              全部归档 <span aria-hidden='true'>→</span>
            </SmartLink>
          </div>
          <ArticleAround prev={previous} next={following} />
          {showRelated && <RecommendPosts recommendPosts={related} />}
        </section>
      )}
    </div>
  )
}
