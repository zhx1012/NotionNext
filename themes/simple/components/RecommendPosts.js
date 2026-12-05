import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import CONFIG from '../config'
import { siteConfig } from '@/lib/config'

/**
 * 展示文章推荐
 */
const RecommendPosts = ({ recommendPosts }) => {
  const { locale } = useGlobal()
  if (
    !siteConfig('SIMPLE_ARTICLE_RECOMMEND_POSTS', null, CONFIG) ||
    !recommendPosts ||
    recommendPosts.length < 1
  ) {
    return <></>
  }

  return (
    <section className='simple-related-posts'>
      <h3>{locale.COMMON.RELATE_POSTS}</h3>
      <ul>
        {recommendPosts.map(post => (
          <li key={post.id || post.href || post.slug}>
            <SmartLink
              href={post.href || `/${post.slug}`}
              className='simple-related-link'
            >
              <span>{post.title}</span>
              <span aria-hidden='true'>↗</span>
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
export default RecommendPosts
