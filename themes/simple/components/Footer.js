import AnalyticsBusuanzi from '@/components/AnalyticsBusuanzi'
import { BeiAnGongAn } from '@/components/BeiAnGongAn'
import { siteConfig } from '@/lib/config'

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
  const copyrightDate =
    parseInt(since) < currentYear ? since + '-' + currentYear : currentYear

  return (
    <footer className='simple-footer'>
      <div className='simple-shell simple-footer-inner'>
        <div className='text-center'>
          &copy; {`${copyrightDate}`} {siteConfig('AUTHOR')}
        </div>
        <div className='md:p-0 text-center md:text-right text-xs'>
          {/* 右侧链接 */}
          {/* <a href="#" className="text-black no-underline hover:underline">Privacy Policy</a> */}
          {siteConfig('BEI_AN') && (
            <a
              href={siteConfig('BEI_AN_LINK')}
              className='no-underline hover:underline ml-4'
            >
              {siteConfig('BEI_AN')}
            </a>
          )}
          <BeiAnGongAn />
          {ANALYTICS_BUSUANZI_ENABLE && (
            <div className='inline-flex ml-4'>
              <AnalyticsBusuanzi />
            </div>
          )}
          <span className='no-underline ml-4'>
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
    </footer>
  )
}
