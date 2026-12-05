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
  const { notice, post, lock, categoryOptions, tagOptions } = props
  return (
    <>
      {!lock && (
        <div className='simple-desktop-toc'>
          <Catalog {...props} />
        </div>
      )}

      {!post && (
        <section className='simple-discover'>
          <h2>探索文章</h2>
          <p>从一个主题开始阅读。</p>
          <div className='simple-category-links'>
            {categoryOptions?.map(category => (
              <SmartLink
                key={category.name}
                href={`/category/${encodeURIComponent(category.name)}`}
              >
                <span>{category.name}</span>
                <span>{category.count}</span>
              </SmartLink>
            ))}
          </div>
          {tagOptions?.length > 0 && (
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
          )}
          <SmartLink href='/archive' className='simple-read-link'>
            查看全部归档 <span aria-hidden='true'>→</span>
          </SmartLink>
        </section>
      )}
      {siteConfig('SIMPLE_LIVE2D_ENABLE', false, CONFIG) && <Live2D />}

      <Announcement post={notice} />

      <AdSlot />
      <WWAds orientation='vertical' className='w-full' />
    </>
  )
}
