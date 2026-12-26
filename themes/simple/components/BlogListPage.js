import { AdSlot } from '@/components/GoogleAdsense'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import CONFIG from '../config'
import { BlogItem } from './BlogItem'

/**
 * 博客列表
 * @param {*} props
 * @returns
 */
export default function BlogListPage(props) {
  const {
    page = 1,
    posts,
    postCount,
    featuredFirst = false,
    homeFeed = false,
    itemHeadingLevel = 'h2'
  } = props
  const router = useRouter()
  const { NOTION_CONFIG } = useGlobal()
  const POSTS_PER_PAGE = siteConfig('POSTS_PER_PAGE', null, NOTION_CONFIG)
  const totalPage = Math.ceil(postCount / POSTS_PER_PAGE)
  const currentPage = +page

  // 博客列表嵌入广告
  const SIMPLE_POST_AD_ENABLE = siteConfig(
    'SIMPLE_POST_AD_ENABLE',
    false,
    CONFIG
  )

  const showPrev = currentPage > 1
  const showNext = page < totalPage
  const pagePrefix = router.asPath
    .split('?')[0]
    .replace(/\/page\/[1-9]\d*/, '')
    .replace(/\/$/, '')
    .replace('.html', '')

  return (
    <div className='w-full mb-12'>
      <div id='posts-wrapper'>
        {posts?.map((p, index) => (
          <div key={p.id}>
            {SIMPLE_POST_AD_ENABLE && (index + 1) % 3 === 0 && (
              <AdSlot type='in-article' />
            )}
            {SIMPLE_POST_AD_ENABLE && index + 1 === 4 && <AdSlot type='flow' />}
            <BlogItem
              post={p}
              featured={featuredFirst && currentPage === 1 && index === 0}
              homeRow={
                homeFeed && !(featuredFirst && currentPage === 1 && index === 0)
              }
              headingLevel={itemHeadingLevel}
            />
          </div>
        ))}
      </div>

      <nav className='simple-pagination' aria-label='文章分页'>
        {showPrev ? (
          <SmartLink
            href={{
              pathname:
                currentPage - 1 === 1
                  ? `${pagePrefix}/`
                  : `${pagePrefix}/page/${currentPage - 1}`,
              query: router.query.s ? { s: router.query.s } : {}
            }}
            className='text-blue-600 border-b border-blue-400 no-underline pb-1 px-3'
          >
            <i className='fa-solid fa-arrow-left' aria-hidden='true' /> 上一页
          </SmartLink>
        ) : (
          <span />
        )}
        {showNext && (
          <SmartLink
            href={{
              pathname: `${pagePrefix}/page/${currentPage + 1}`,
              query: router.query.s ? { s: router.query.s } : {}
            }}
            className='text-blue-600 border-b border-blue-400 no-underline pb-1 px-3'
          >
            下一页 <i className='fa-solid fa-arrow-right' aria-hidden='true' />
          </SmartLink>
        )}
      </nav>
    </div>
  )
}
