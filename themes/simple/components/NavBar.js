import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import { useSimpleGlobal } from '..'
import { MenuList } from './MenuList'

export default function NavBar({ children, ...props }) {
  const [showSearchInput, changeShowSearchInput] = useState(false)
  const router = useRouter()
  const { searchModal } = useSimpleGlobal()
  const { locale } = useGlobal()
  const composing = useRef(false)
  const searchButton = useRef(null)
  useEffect(() => {
    changeShowSearchInput(false)
  }, [router.asPath])
  const closeSearch = () => {
    changeShowSearchInput(false)
    searchButton.current?.focus()
  }
  const toggleShowSearchInput = () => {
    if (siteConfig('ALGOLIA_APP_ID')) searchModal.current?.openSearch()
    else if (showSearchInput) closeSearch()
    else changeShowSearchInput(true)
  }
  const onKeyDown = e => {
    if (composing.current || e.nativeEvent.isComposing || e.keyCode === 229)
      return
    if (e.key === 'Escape') closeSearch()
    if (e.key === 'Enter') {
      const search = e.currentTarget.value.trim()
      if (search) router.push(`/search/${encodeURIComponent(search)}`)
    }
  }
  return (
    <nav className='simple-nav' aria-label='主导航'>
      <div id='nav-bar-inner' className='simple-nav-inner'>
        <MenuList
          {...props}
          searchOpen={showSearchInput}
          onOpen={() => changeShowSearchInput(false)}
        >
          {children}
        </MenuList>
        <button
          ref={searchButton}
          type='button'
          className='simple-nav-search simple-icon-button'
          aria-label={
            showSearchInput ? '关闭搜索' : locale?.NAV?.SEARCH || '搜索'
          }
          aria-expanded={showSearchInput}
          aria-controls={showSearchInput ? 'simple-search-panel' : undefined}
          onClick={toggleShowSearchInput}
        >
          <i
            aria-hidden='true'
            className={showSearchInput ? 'fas fa-times' : 'fas fa-search'}
          />
        </button>
      </div>
      {showSearchInput && (
        <div id='simple-search-panel' className='simple-search-panel'>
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
            aria-label={locale?.SEARCH?.ARTICLES || '搜索文章'}
            type='search'
            name='s'
            autoComplete='off'
            placeholder='输入关键词，按回车搜索'
          />
        </div>
      )}
    </nav>
  )
}
