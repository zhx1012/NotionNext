import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import CONFIG from '../config'
import { MenuItemDrop } from './MenuItemDrop'

export const MenuList = ({ customNav, customMenu }) => {
  const { locale } = useGlobal()
  const [isOpen, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const router = useRouter()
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
  if (!links?.length) return null
  return (
    <div
      className='simple-menu'
      onKeyDown={event => {
        if (event.key === 'Escape' && !event.defaultPrevented) {
          setOpen(false)
          toggleRef.current?.focus()
        }
      }}
    >
      <button
        ref={toggleRef}
        type='button'
        className='simple-menu-toggle'
        aria-expanded={isOpen}
        aria-controls='simple-menu-links'
        onClick={() => setOpen(!isOpen)}
      >
        <i
          aria-hidden='true'
          className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}
        />
        {isOpen ? '收起菜单' : '菜单'}
      </button>
      <ul
        id='simple-menu-links'
        className={`simple-menu-links ${isOpen ? 'is-open' : ''}`}
      >
        {links.map((link, index) => (
          <MenuItemDrop key={index} link={link} />
        ))}
      </ul>
      <noscript>
        <style>
          {
            '.simple-menu-links{display:flex!important;position:static!important;flex-wrap:wrap}.simple-menu-toggle{display:none!important}'
          }
        </style>
      </noscript>
    </div>
  )
}
