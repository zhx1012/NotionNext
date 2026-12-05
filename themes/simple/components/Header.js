import LazyImage from '@/components/LazyImage'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import { useGlobal } from '@/lib/global'
import { Moon, Sun } from '@/components/HeroIcons'
import SocialButton from './SocialButton'

export default function Header({ siteInfo }) {
  const { isDarkMode, toggleDarkMode } = useGlobal()
  return (
    <header className='simple-header'>
      <div className='simple-shell simple-header-inner'>
        <SmartLink
          href='/'
          className='simple-brand'
          aria-label={`${siteConfig('TITLE')} · 首页`}
        >
          <LazyImage
            priority
            src={siteInfo?.icon}
            width={44}
            height={44}
            alt=''
          />
          <span>{siteConfig('TITLE') || siteConfig('AUTHOR')}</span>
        </SmartLink>
        <div className='simple-header-actions'>
          <SocialButton />
          <button
            type='button'
            className='simple-icon-button'
            onClick={toggleDarkMode}
            aria-label={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}
            title={isDarkMode ? '切换到浅色模式' : '切换到深色模式'}
          >
            {isDarkMode ? <Sun /> : <Moon />}
          </button>
        </div>
      </div>
    </header>
  )
}
