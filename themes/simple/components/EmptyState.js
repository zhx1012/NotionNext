import SmartLink from '@/components/SmartLink'

export default function EmptyState({ title, children }) {
  return (
    <section className='simple-empty-state'>
      <h2>{title}</h2>
      <p>{children}</p>
      <div className='simple-empty-actions'>
        <SmartLink href='/category' className='simple-read-link'>
          浏览文章分类 <span aria-hidden='true'>→</span>
        </SmartLink>
        <SmartLink href='/' className='simple-read-link'>
          返回首页
        </SmartLink>
      </div>
    </section>
  )
}
