import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useRef, useState } from 'react'
import { useSimpleGlobal } from '..'
import { MenuList } from './MenuList'

/**
 * 菜单导航
 * @param {*} props
 * @returns
 */
export default function NavBar(props) {
  const [showSearchInput, changeShowSearchInput] = useState(false)
  const router = useRouter()
  const { searchModal } = useSimpleGlobal()
  const { locale } = useGlobal()
  const composing = useRef(false)

  // 展示搜索框
  const toggleShowSearchInput = () => {
    if (siteConfig('ALGOLIA_APP_ID')) {
      searchModal.current?.openSearch()
    } else {
      changeShowSearchInput(!showSearchInput)
    }
  }

  const onKeyDown = e => {
    if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229)
      return
    if (e.key === 'Enter') {
      const search = e.currentTarget.value.trim()
      if (search) {
        router.push(`/search/${encodeURIComponent(search)}`)
      }
    }
  }

  return (
    <nav className='w-full bg-white md:pt-0  relative z-20 shadow border-t border-gray-100 dark:border-hexo-black-gray dark:bg-black'>
      <div
        id='nav-bar-inner'
        className='h-12 mx-auto max-w-9/10 justify-between items-center text-sm md:text-md md:justify-start'
      >
        {/* 左侧菜单 */}
        <div className='h-full w-full float-left text-center md:text-left flex flex-wrap items-stretch md:justify-start md:items-start space-x-4'>
          {showSearchInput && (
            <input
              autoFocus
              id='simple-search'
              onKeyDown={onKeyDown}
              onCompositionStart={() => {
                composing.current = true
              }}
              onCompositionEnd={() => {
                composing.current = false
              }}
              className='float-left w-full outline-none h-full px-4'
              aria-label={locale?.SEARCH?.ARTICLES || 'Search articles'}
              type='search'
              name='s'
              autoComplete='off'
              placeholder={locale?.SEARCH?.ARTICLES || 'Search articles'}
            />
          )}
          {!showSearchInput && <MenuList {...props} />}
        </div>

        <div className='absolute right-12 h-full text-center px-2 flex items-center text-blue-400  cursor-pointer'>
          {/* <!-- extra links --> */}
          <button
            type='button'
            aria-label={
              showSearchInput ? 'Close search' : locale?.NAV?.SEARCH || 'Search'
            }
            aria-expanded={showSearchInput}
            className={
              showSearchInput
                ? 'fa-regular fa-circle-xmark'
                : 'fa-solid fa-magnifying-glass' + ' align-middle'
            }
            onClick={toggleShowSearchInput}
          ></button>
        </div>
      </div>
    </nav>
  )
}
