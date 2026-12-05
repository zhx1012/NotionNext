import { useGlobal } from '@/lib/global'
import { useEffect, useState } from 'react'

/**
 * 跳转到网页顶部
 * 当屏幕下滑500像素后会出现该控件
 * @param targetRef 关联高度的目标html标签
 * @param showPercent 是否显示百分比
 * @returns {JSX.Element}
 * @constructor
 */
const JumpToTopButton = () => {
  const { locale } = useGlobal()
  const [show, switchShow] = useState(false)
  const scrollListener = () => {
    const scrollY = window.pageYOffset
    const shouldShow = scrollY > 200
    if (shouldShow !== show) {
      switchShow(shouldShow)
    }
  }

  useEffect(() => {
    document.addEventListener('scroll', scrollListener, { passive: true })
    return () => document.removeEventListener('scroll', scrollListener)
  }, [show])

  return (
    <button
      type='button'
      title={locale.POST.TOP}
      aria-label={locale.POST.TOP}
      className={(show ? '' : 'invisible') + ' simple-back-top'}
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia('(prefers-reduced-motion: reduce)')
            .matches
            ? 'auto'
            : 'smooth'
        })
      }
    >
      <i className='fas fa-angle-up' aria-hidden='true' />
    </button>
  )
}

export default JumpToTopButton
