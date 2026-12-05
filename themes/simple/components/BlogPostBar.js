import { useGlobal } from '@/lib/global'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

/**
 * 文章列表上方嵌入
 * @param {*} props
 * @returns
 */
export default function BlogPostBar(props) {
  const { tag, category, keyword, postCount, posts } = props
  const { locale } = useGlobal()
  const descriptions = siteConfig('SIMPLE_CATEGORY_DESCRIPTIONS', null, CONFIG)

  if (tag) {
    return (
      <div className='simple-page-heading'>
        <h1>
          {locale.COMMON.TAGS}：{tag}
        </h1>
        <p>与「{tag}」相关的文章。</p>
      </div>
    )
  } else if (category) {
    return (
      <div className='simple-page-heading'>
        <h1>
          {locale.COMMON.CATEGORY}：{category}
        </h1>
        <p>
          {typeof descriptions?.[category] === 'string'
            ? descriptions[category]
            : '按主题整理的实践与记录。'}
        </p>
      </div>
    )
  } else {
    return (
      <div className='simple-section-heading'>
        <h2>{keyword ? `「${keyword}」的搜索结果` : '文章列表'}</h2>
        {typeof (postCount ?? posts?.length) === 'number' && (
          <span>{postCount ?? posts.length} 篇文章</span>
        )}
      </div>
    )
  }
}
