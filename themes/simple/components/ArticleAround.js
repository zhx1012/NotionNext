import SmartLink from '@/components/SmartLink'

/**
 * 上一篇，下一篇文章
 * @param {prev,next} param0
 * @returns
 */
export default function ArticleAround({ prev, next }) {
  if (!prev && !next) {
    return <></>
  }
  return (
    <nav className='simple-article-around' aria-label='相邻文章'>
      {prev && (
        <SmartLink href={prev.href || `/${prev.slug}`} passHref>
          <span>← 上一篇</span>
          <strong>{prev.title}</strong>
        </SmartLink>
      )}
      {next && (
        <SmartLink href={next.href || `/${next.slug}`} passHref>
          <span>下一篇 →</span>
          <strong>{next.title}</strong>
        </SmartLink>
      )}
    </nav>
  )
}
