import { useGlobal } from '@/lib/global'
import throttle from 'lodash.throttle'
import { uuidToId } from 'notion-utils'
import { useEffect, useRef, useState } from 'react'

export const getCatalogItems = post =>
  (post?.toc || []).filter(
    item => typeof item?.text === 'string' && item.text.trim()
  )

/**
 * 目录导航组件
 * @param toc
 * @returns {JSX.Element}
 * @constructor
 */
const Catalog = ({ post }) => {
  const { locale } = useGlobal()
  // 目录自动滚动
  const tRef = useRef(null)
  // 同步选中目录事件
  const [activeSection, setActiveSection] = useState(null)
  const toc = getCatalogItems(post)

  // 监听滚动事件
  useEffect(() => {
    const throttleMs = 200
    const sectionIds = new Set(
      getCatalogItems(post).map(item => uuidToId(item.id))
    )
    const actionSectionScrollSpy = throttle(() => {
      const sections = document.getElementsByClassName('notion-h')
      let prevBBox = null
      let currentSectionId = null
      for (let i = 0; i < sections.length; ++i) {
        const section = sections[i]
        if (!section || !(section instanceof Element)) continue
        const sectionId = section.getAttribute('data-id')
        if (!sectionIds.has(sectionId)) continue
        if (!currentSectionId) {
          currentSectionId = sectionId
        }
        const bbox = section.getBoundingClientRect()
        const prevHeight = prevBBox ? bbox.top - prevBBox.bottom : 0
        const offset = Math.max(150, prevHeight / 4)
        if (bbox.top - offset < 0) {
          currentSectionId = sectionId
          prevBBox = bbox
          continue
        }
        break
      }
      setActiveSection(currentSectionId)
      const current = tRef.current?.querySelector(
        `a[href="#${currentSectionId}"]`
      )
      const scrollContainer =
        tRef.current?.closest('.simple-sidebar-article') || tRef.current
      if (current && scrollContainer) {
        const parent = scrollContainer.getBoundingClientRect()
        const item = current.getBoundingClientRect()
        if (item.top < parent.top) {
          scrollContainer.scrollTop += item.top - parent.top
        } else if (item.bottom > parent.bottom) {
          scrollContainer.scrollTop += item.bottom - parent.bottom
        }
      }
    }, throttleMs)

    window.addEventListener('scroll', actionSectionScrollSpy, { passive: true })
    actionSectionScrollSpy()
    return () => {
      window.removeEventListener('scroll', actionSectionScrollSpy)
      actionSectionScrollSpy.cancel()
    }
  }, [post])

  // 无目录就直接返回空
  if (toc.length < 1) {
    return <></>
  }

  return (
    <section className='simple-catalog'>
      <h2>{locale.COMMON.TABLE_OF_CONTENTS}</h2>

      <nav ref={tRef} aria-label={locale.COMMON.TABLE_OF_CONTENTS}>
        {toc.map(tocItem => {
          const id = uuidToId(tocItem.id)
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={activeSection === id ? 'location' : undefined}
              className='catalog-item'
            >
              <span
                style={{
                  display: 'inline-block',
                  marginLeft: tocItem.indentLevel * 16
                }}
              >
                {tocItem.text}
              </span>
            </a>
          )
        })}
      </nav>
    </section>
  )
}

export default Catalog
