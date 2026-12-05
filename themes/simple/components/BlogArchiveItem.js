import SmartLink from '@/components/SmartLink'

/**
 * 归档分组文章
 * @param {*} param0
 * @returns
 */
export default function BlogArchiveItem({ archiveTitle, archivePosts }) {
  return (
    <section key={archiveTitle} className='simple-archive-group'>
      <h2 id={archiveTitle}>{archiveTitle}</h2>

      <ul>
        {archivePosts[archiveTitle].map(post => {
          return (
            <li key={post.id} id={post?.publishDay}>
              <SmartLink href={post?.href} passHref>
                <time dateTime={post.publishDay}>
                  {post.date?.start_date || post.publishDay}
                </time>
                <span>{post.title}</span>
              </SmartLink>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
