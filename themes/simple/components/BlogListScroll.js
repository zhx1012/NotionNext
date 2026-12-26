import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import throttle from 'lodash.throttle'
import { useCallback, useEffect, useRef, useState } from 'react'
import { BlogItem } from './BlogItem'

/**
 * 滚动博客列表
 * @param {*} props
 * @returns
 */
export default function BlogListScroll(props) {
  const {
    posts,
    featuredFirst = false,
    homeFeed = false,
    itemHeadingLevel = 'h2'
  } = props
  const { locale, NOTION_CONFIG } = useGlobal()
  const [page, updatePage] = useState(1)
  const POSTS_PER_PAGE = siteConfig('POSTS_PER_PAGE', null, NOTION_CONFIG)
  let hasMore = false
  const postsToShow = posts
    ? Object.assign(posts).slice(0, POSTS_PER_PAGE * page)
    : []

  if (posts) {
    const totalCount = posts.length
    hasMore = page * POSTS_PER_PAGE < totalCount
  }
  const handleGetMore = () => {
    if (!hasMore) return
    updatePage(page + 1)
  }

  const targetRef = useRef(null)

  // 监听滚动自动分页加载
  const scrollTrigger = useCallback(
    throttle(() => {
      const scrollS = window.scrollY + window.outerHeight
      const clientHeight = targetRef
        ? targetRef.current
          ? targetRef.current.clientHeight
          : 0
        : 0
      if (scrollS > clientHeight + 100) {
        handleGetMore()
      }
    }, 500)
  )

  useEffect(() => {
    window.addEventListener('scroll', scrollTrigger, { passive: true })

    return () => {
      window.removeEventListener('scroll', scrollTrigger)
    }
  })

  return (
    <div id='posts-wrapper' className='w-full mb-12' ref={targetRef}>
      {postsToShow.map((p, index) => (
        <BlogItem
          key={p.id}
          post={p}
          featured={featuredFirst && index === 0}
          homeRow={homeFeed && !(featuredFirst && index === 0)}
          headingLevel={itemHeadingLevel}
        />
      ))}

      {hasMore ? (
        <button
          type='button'
          onClick={handleGetMore}
          className='simple-load-more'
        >
          {locale.COMMON.MORE}
        </button>
      ) : (
        <p className='simple-list-end'>{locale.COMMON.NO_MORE}</p>
      )}
    </div>
  )
}
