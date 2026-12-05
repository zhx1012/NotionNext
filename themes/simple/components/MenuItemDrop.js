import SmartLink from '@/components/SmartLink'
import { useRouter } from 'next/router'
import { useEffect, useId, useRef, useState } from 'react'

export const MenuItemDrop = ({ link }) => {
  const [show, setShow] = useState(false)
  const toggleRef = useRef(null)
  const id = useId()
  const { asPath = '/' } = useRouter()
  const path = asPath.split(/[?#]/)[0]
  const isActive = href =>
    href === '/'
      ? path === '/'
      : href && (path === href || path.startsWith(`${href}/`))
  useEffect(() => setShow(false), [asPath])
  if (!link?.show) return null
  const hasSubMenu = link.subMenus?.length > 0
  const active = hasSubMenu
    ? link.subMenus.some(item => isActive(item.href))
    : isActive(link.href)
  return (
    <li
      className={`simple-menu-item ${!hasSubMenu && link.href === '/search' ? 'simple-search-page-link' : ''}`}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setShow(false)
      }}
      onKeyDown={event => {
        if (event.key === 'Escape' && show) {
          event.preventDefault()
          setShow(false)
          toggleRef.current?.focus()
        }
      }}
    >
      {hasSubMenu ? (
        <>
          <button
            ref={toggleRef}
            type='button'
            className={`simple-menu-link ${active ? 'is-active' : ''}`}
            aria-expanded={show}
            aria-controls={id}
            onClick={() => setShow(!show)}
          >
            {link.name}
            <i className='fas fa-chevron-down' aria-hidden='true' />
          </button>
          <ul id={id} className='simple-submenu' hidden={!show}>
            {link.subMenus.map((item, index) => (
              <li key={index}>
                <SmartLink
                  href={item.href}
                  target={item.target || link.target}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                >
                  {item.title || item.name}
                </SmartLink>
              </li>
            ))}
          </ul>
          <noscript>
            <style>
              {
                '.simple-submenu[hidden]{display:block!important;position:static!important}'
              }
            </style>
          </noscript>
        </>
      ) : (
        <SmartLink
          href={link.href}
          target={link.target}
          className='simple-menu-link'
          aria-current={active ? 'page' : undefined}
        >
          {link.name}
        </SmartLink>
      )}
    </li>
  )
}
