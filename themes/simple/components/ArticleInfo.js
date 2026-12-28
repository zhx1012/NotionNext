import SmartLink from '@/components/SmartLink'
import { useGlobal } from '@/lib/global'
import { siteConfig } from '@/lib/config'
import NotionIcon from '@/components/NotionIcon'
import CONFIG from '../config'

export default function ArticleInfo({ post }) {
  const { locale } = useGlobal()
  const authorLink = siteConfig('SIMPLE_AUTHOR_LINK', null, CONFIG)
  return (
    <header className='simple-article-header'>
      <nav className='simple-article-location' aria-label='文章位置'>
        <SmartLink href='/archive' className='simple-back-link'>
          <span aria-hidden='true'>←</span> 返回文章列表
        </SmartLink>
        {post.category && (
          <>
            <span aria-hidden='true'>/</span>
            <SmartLink
              className='simple-article-category'
              href={`/category/${encodeURIComponent(post.category)}`}
            >
              {post.category}
            </SmartLink>
          </>
        )}
      </nav>
      <h1>
        {siteConfig('POST_TITLE_ICON') && (
          <span className='simple-post-icon'>
            <NotionIcon icon={post.pageIcon} />
          </span>
        )}
        {post.title}
      </h1>
      {post.type !== 'Page' && (
        <>
          <div className='simple-article-meta'>
            {authorLink && authorLink !== '#' ? (
              <SmartLink href={authorLink}>{siteConfig('AUTHOR')}</SmartLink>
            ) : (
              <span>{siteConfig('AUTHOR')}</span>
            )}
            {post.publishDay && (
              <span>
                {locale.COMMON.POST_TIME}{' '}
                <time dateTime={post.publishDay}>{post.publishDay}</time>
              </span>
            )}
            {post.lastEditedDay && post.lastEditedDay !== post.publishDay && (
              <span>
                {locale.COMMON.LAST_EDITED_TIME}{' '}
                <time dateTime={post.lastEditedDay}>{post.lastEditedDay}</time>
              </span>
            )}
            <span className='hidden busuanzi_container_page_pv'>
              阅读 <span className='busuanzi_value_page_pv' />
            </span>
          </div>
        </>
      )}
    </header>
  )
}
