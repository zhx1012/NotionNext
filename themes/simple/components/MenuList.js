import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import CONFIG from '../config'
import { MenuItemDrop } from './MenuItemDrop'

export const MenuList = ({
  customNav,
  customMenu,
  children,
  searchOpen,
  onOpen
}) => {
  const { locale } = useGlobal()
  const [isOpen, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const router = useRouter()
  useEffect(() => {
    if (searchOpen) setOpen(false)
  }, [searchOpen])
  useEffect(() => {
    const close = () => setOpen(false)
    router.events?.on('routeChangeStart', close)
    return () => router.events?.off('routeChangeStart', close)
  }, [router.events])
  let links = [
    { name: locale.NAV.INDEX || '首页', href: '/', show: true },
    {
      name: locale.NAV.SEARCH,
      href: '/search',
      show: siteConfig('SIMPLE_MENU_SEARCH', null, CONFIG)
    },
    {
      name: locale.NAV.ARCHIVE,
      href: '/archive',
      show: siteConfig('SIMPLE_MENU_ARCHIVE', null, CONFIG)
    },
    {
      name: locale.COMMON.CATEGORY,
      href: '/category',
      show: siteConfig('SIMPLE_MENU_CATEGORY', null, CONFIG)
    },
    {
      name: locale.COMMON.TAGS,
      href: '/tag',
      show: siteConfig('SIMPLE_MENU_TAG', null, CONFIG)
    }
  ]
  if (customNav) links = links.concat(customNav)
  if (siteConfig('CUSTOM_MENU')) links = customMenu
  return (
    <div
      className='simple-menu'
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && isOpen && !event.defaultPrevented) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <button
        ref={toggleRef}
        type='button'
        className='simple-menu-toggle'
        aria-label={isOpen ? '收起菜单' : '菜单'}
        aria-expanded={isOpen}
        aria-controls='simple-menu-panel'
        onClick={() => {
          if (!isOpen) onOpen?.()
          setOpen(!isOpen)
        }}
      >
        <i
          aria-hidden='true'
          className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}
        />
      </button>
      <div
        id='simple-menu-panel'
        className={`simple-menu-panel ${isOpen ? 'is-open' : ''}`}
      >
        <ul className='simple-menu-links'>
          {links?.map((link, index) => (
            <MenuItemDrop key={index} link={link} />
          ))}
        </ul>
        {children && <div className='simple-header-actions'>{children}</div>}
      </div>
      <noscript>
        <style>
          {
            '.simple-header-inner{flex-wrap:wrap}.simple-nav{flex-basis:100%!important}.simple-menu-panel{display:flex!important;position:static!important;flex-wrap:wrap;max-height:none!important;border:0!important;box-shadow:none!important}.simple-menu{flex:1!important}.simple-menu-toggle,.simple-nav-search,.simple-appearance-button{display:none!important}.simple-search-page-link{display:block!important}'
          }
        </style>
      </noscript>
    </div>
  )
}
