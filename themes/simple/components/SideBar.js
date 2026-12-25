import { AdSlot } from '@/components/GoogleAdsense'
import Live2D from '@/components/Live2D'
import Announcement from './Announcement'
import Catalog from './Catalog'
import WWAds from '@/components/WWAds'
import SmartLink from '@/components/SmartLink'
import { siteConfig } from '@/lib/config'
import CONFIG from '../config'

/**
 * 侧边栏
 * @param {*} props
 * @returns
 */
export default function SideBar(props) {
  const { notice, post, lock, tagOptions } = props
  return (
    <>
      {!lock && (
        <div className='simple-desktop-toc'>
          <Catalog {...props} />
        </div>
      )}

      {!post && (
        <>
          <section className='simple-discover'>
            <h2>关于这里</h2>
            <p className='simple-about-copy'>
              {siteConfig('SIMPLE_ABOUT_DESCRIPTION', null, CONFIG)}
            </p>
            <SmartLink href='/archive' className='simple-read-link'>
              查看全部归档 <span aria-hidden='true'>→</span>
            </SmartLink>
          </section>
          {tagOptions?.length > 0 && (
            <section className='simple-sidebar-topics'>
              <h3>从关键词开始</h3>
              <div className='simple-sidebar-tags'>
                {tagOptions.map(tag => (
                  <SmartLink
                    key={tag.name}
                    href={`/tag/${encodeURIComponent(tag.name)}`}
                  >
                    #{tag.name}
                  </SmartLink>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      {siteConfig('SIMPLE_LIVE2D_ENABLE', false, CONFIG) && <Live2D />}

      {siteConfig('SIMPLE_ANNOUNCEMENT_ENABLE', false, CONFIG) && (
        <Announcement post={notice} />
      )}

      <AdSlot />
      <WWAds orientation='vertical' className='w-full' />
    </>
  )
}
