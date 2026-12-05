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
      <SmartLink href='/' className='simple-back-link'>
        ← 返回文章列表
      </SmartLink>
      {post.category && (
        <SmartLink
          className='simple-article-category'
          href={`/category/${encodeURIComponent(post.category)}`}
        >
          {post.category}
        </SmartLink>
      )}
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
          {post.tags?.length > 0 && (
            <div className='simple-post-tags'>
              {post.tags.map(tag => (
                <SmartLink href={`/tag/${encodeURIComponent(tag)}`} key={tag}>
                  #{tag}
                </SmartLink>
              ))}
            </div>
          )}
        </>
      )}
    </header>
  )
}
