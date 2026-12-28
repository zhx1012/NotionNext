import AnalyticsBusuanzi from '@/components/AnalyticsBusuanzi'
import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import { siteConfig } from '@/lib/config'
import SmartLink from '@/components/SmartLink'

/**
 * 页脚
 * @param {*} props
 * @returns
 */
export default function Footer(props) {
  const d = new Date()
  const currentYear = d.getFullYear()
  const since = siteConfig('SINCE')
  const ANALYTICS_BUSUANZI_ENABLE = siteConfig('ANALYTICS_BUSUANZI_ENABLE')
  const rss = siteConfig('ENABLE_RSS')
  const rssEnabled = rss === true || rss === 'true'
  const copyrightDate =
    parseInt(since) < currentYear ? since + '-' + currentYear : currentYear

  return (
    <footer className='simple-footer'>
      <div className='simple-shell'>
        <div className='simple-footer-top'>
          <div className='simple-footer-subscribe'>
            <h2>
              {rssEnabled ? '把下一篇，留给阅读器。' : siteConfig('TITLE')}
            </h2>
            <p>
              {rssEnabled
                ? '通过 RSS 获取新文章，在熟悉的阅读器里继续阅读。'
                : siteConfig('DESCRIPTION')}
            </p>
            {rssEnabled && (
              <a href='/rss/feed.xml' className='simple-read-link'>
                订阅 RSS <span aria-hidden='true'>↗</span>
              </a>
            )}
          </div>
          <nav className='simple-footer-nav' aria-label='页脚导航'>
            <SmartLink href='/category'>文章分类</SmartLink>
            <SmartLink href='/tag'>文章标签</SmartLink>
            <SmartLink href='/archive'>文章</SmartLink>
            <SmartLink href='/search'>搜索文章</SmartLink>
          </nav>
        </div>
        <div className='simple-footer-inner'>
          <div>
            &copy; {`${copyrightDate}`} {siteConfig('AUTHOR')}
          </div>
          <div className='simple-footer-credits'>
            {siteConfig('BEI_AN') && (
              <a
                href={siteConfig('BEI_AN_LINK')}
                className='no-underline hover:underline'
              >
                {siteConfig('BEI_AN')}
              </a>
            )}
            <BeiAnGongAn />
            {ANALYTICS_BUSUANZI_ENABLE && (
              <div className='inline-flex'>
                <AnalyticsBusuanzi />
              </div>
            )}
            <span>
              由{' '}
              <a
                href='https://github.com/notionnext-org/NotionNext'
                className=' hover:underline'
              >
                NotionNext
              </a>{' '}
              驱动
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
