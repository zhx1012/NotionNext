import LazyImage from '@/components/LazyImage'
import NotionIcon from '@/components/NotionIcon'
import NotionPage from '@/components/NotionPage'
import TwikooCommentCount from '@/components/TwikooCommentCount'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { formatDateFmt } from '@/lib/utils/formatDate'
import CONFIG from '../config'
import { getArticleCoverPath } from '../articleCover'

export const BlogItem = ({
  post,
  featured = false,
  homeRow = false,
  headingLevel = 'h2'
}) => {
  const { NOTION_CONFIG } = useGlobal()
  const showCover =
    siteConfig('SIMPLE_POST_COVER_ENABLE', false, CONFIG) &&
    post.pageCoverThumbnail
  const localCover = featured && getArticleCoverPath(post)
  const cover = showCover || localCover
  const isThemeArtwork = Boolean(localCover && !showCover)
  const showPreview =
    siteConfig('POST_LIST_PREVIEW', false, NOTION_CONFIG) && post.blockMap
  const date = post.date?.start_date || post.publishDay || post.createdTime
  const Title = headingLevel === 'h3' ? 'h3' : 'h2'
  return (
    <article
      className={[
        'simple-post',
        featured && 'simple-post-featured',
        homeRow && 'simple-post-home-row'
      ]
        .filter(Boolean)
        .join(' ')}
      data-has-cover={featured && cover ? 'true' : undefined}
      data-art-cover={isThemeArtwork ? 'true' : undefined}
    >
      <div className='simple-post-meta'>
        {post.category && !homeRow && (
          <SmartLink
            className='simple-post-category'
            href={`/category/${encodeURIComponent(post.category)}`}
          >
            {post.category}
          </SmartLink>
        )}
        {date && (
          <SmartLink
            href={`/archive#${formatDateFmt(post.publishDate, 'yyyy-MM')}`}
          >
            <time dateTime={date}>{date}</time>
          </SmartLink>
        )}
        <TwikooCommentCount post={post} />
      </div>
      {post.category && homeRow && (
        <SmartLink
          className='simple-post-category simple-post-home-row-category'
          href={`/category/${encodeURIComponent(post.category)}`}
        >
          {post.category}
        </SmartLink>
      )}
      <Title className='simple-post-title'>
        <SmartLink href={post.href} className='blog-item-title'>
          {siteConfig('SIMPLE_POST_TITLE_ICON', false, CONFIG) &&
            siteConfig('POST_TITLE_ICON') && (
              <span className='simple-post-icon'>
                <NotionIcon icon={post.pageIcon} />
              </span>
            )}
          {post.title}
        </SmartLink>
      </Title>
      {cover && (
        <SmartLink
          href={post.href}
          className='simple-post-cover'
          aria-label={`文章封面：${post.title}`}
        >
          <LazyImage
            src={showCover ? post.pageCoverThumbnail : cover}
            alt=''
            className='w-full object-cover'
          />
        </SmartLink>
      )}
      {!showPreview && post.summary && (
        <p className='simple-post-summary'>{post.summary}</p>
      )}
      {showPreview && (
        <div className='simple-post-preview'>
          <NotionPage post={post} />
        </div>
      )}
      <div className='simple-post-bottom'>
        {!featured && !homeRow && (
          <SmartLink
            href={post.href}
            className='simple-read-link'
            aria-label={`阅读全文：${post.title}`}
          >
            阅读全文 <span aria-hidden='true'>→</span>
          </SmartLink>
        )}
        <div className='simple-post-tags'>
          {post.tags?.map(tag => (
            <SmartLink key={tag} href={`/tag/${encodeURIComponent(tag)}`}>
              #{tag}
            </SmartLink>
          ))}
        </div>
      </div>
    </article>
  )
}
