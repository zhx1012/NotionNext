import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useImperativeHandle, useRef, useState } from 'react'

const SearchInput = ({ keyword = '', cRef, className = '' }) => {
  const router = useRouter()
  const { locale } = useGlobal()
  const searchInputRef = useRef(null)
  const composing = useRef(false)
  const [searchValue, setSearchValue] = useState(keyword)
  const [onLoading, setLoadingState] = useState(false)
  const searchLabel = locale?.SEARCH?.ARTICLES || 'Search articles'

  useEffect(() => {
    setSearchValue(keyword)
  }, [keyword])

  useImperativeHandle(cRef, () => ({
    focus: () => searchInputRef.current?.focus()
  }))

  const handleSearch = async () => {
    if (composing.current || onLoading) return
    const key = searchValue.trim()
    setLoadingState(true)
    try {
      await router.push(key ? `/search/${encodeURIComponent(key)}` : '/search')
    } catch (error) {
      if (!error?.cancelled) console.error('Search navigation failed:', error)
    } finally {
      setLoadingState(false)
    }
  }

  const cleanSearch = () => {
    setSearchValue('')
    searchInputRef.current?.focus()
  }

  const handleKeyDown = event => {
    if (
      composing.current ||
      event.nativeEvent.isComposing ||
      event.keyCode === 229
    )
      return
    if (event.key === 'Enter') handleSearch()
    if (event.key === 'Escape') cleanSearch()
  }

  return (
    <div
      className={`flex w-full items-center bg-gray-100 dark:bg-gray-900 ${className}`}
    >
      <input
        ref={searchInputRef}
        type='search'
        aria-label={searchLabel}
        placeholder={searchLabel}
        className='outline-none w-full min-w-0 text-sm px-2 transition focus:shadow-lg font-light leading-10 text-black bg-gray-100 dark:bg-gray-900 dark:text-white'
        value={searchValue}
        onChange={event => setSearchValue(event.target.value)}
        onKeyDown={handleKeyDown}
        onCompositionStart={() => {
          composing.current = true
        }}
        onCompositionEnd={() => {
          composing.current = false
        }}
      />
      {searchValue && (
        <button
          type='button'
          aria-label='Clear'
          className='px-3 py-2 text-gray-500 dark:text-gray-300'
          onClick={cleanSearch}
        >
          <i className='fas fa-times' aria-hidden='true' />
        </button>
      )}
      <button
        type='button'
        aria-label={locale?.NAV?.SEARCH || 'Search'}
        disabled={onLoading}
        className='px-3 py-2 text-gray-500 hover:text-black dark:text-gray-300 dark:hover:text-white'
        onClick={() => {
          void handleSearch()
        }}
      >
        <i
          className={`fas ${onLoading ? 'fa-spinner animate-spin' : 'fa-search'}`}
          aria-hidden='true'
        />
      </button>
    </div>
  )
}

export default SearchInput
