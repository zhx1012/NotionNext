import { act, fireEvent, render, screen } from '@testing-library/react'
import { MenuList } from '@/themes/simple/components/MenuList'
import ArticleAround from '@/themes/simple/components/ArticleAround'
import Footer from '@/themes/simple/components/Footer'
import SideBar from '@/themes/simple/components/SideBar'

const events = { on: jest.fn(), off: jest.fn() }
let asPath = '/category/notes'
let mockRssEnabled = true
jest.mock('next/router', () => ({ useRouter: () => ({ asPath, events }) }))
jest.mock('@/lib/config', () => ({
  siteConfig: key =>
    ({
      CUSTOM_MENU: true,
      ENABLE_RSS: mockRssEnabled,
      TITLE: 'Max',
      AUTHOR: 'Max',
      DESCRIPTION: '记录工作与学习中的观察、思考和收获。',
      SIMPLE_ABOUT_DESCRIPTION: '记录工作与学习中的思考。'
    })[key]
}))
jest.mock('@/components/AnalyticsBusuanzi', () => () => null)
jest.mock('@/components/BeiAnGongAn', () => ({ BeiAnGongAn: () => null }))
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/components/Live2D', () => () => null)
jest.mock('@/components/WWAds', () => () => null)
jest.mock('@/themes/simple/components/Announcement', () => () => null)
jest.mock('@/themes/simple/components/Catalog', () => () => null)
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: { NAV: {}, COMMON: {} } })
}))
jest.mock('@/components/SmartLink', () => ({
  __esModule: true,
  default: ({ children, passHref, ...props }) => <a {...props}>{children}</a>
}))
const menu = [
  { name: '首页', href: '/', show: true },
  {
    name: '往期整理',
    show: true,
    subMenus: [
      { title: '文章分类', href: '/category' },
      { title: '历史归档', href: '/archive' }
    ]
  }
]

beforeEach(() => {
  mockRssEnabled = true
})

it('links the sidebar introduction to the About page', () => {
  render(<SideBar />)

  expect(screen.getByText('记录工作与学习中的思考。')).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '关于我' })).toHaveAttribute(
    'href',
    '/about'
  )
})

it('labels the footer archive destination as articles', () => {
  render(<Footer />)

  expect(
    screen.getByRole('link', { name: '文章', exact: true })
  ).toHaveAttribute('href', '/archive')
})

it('uses the effective site description when RSS is disabled', () => {
  mockRssEnabled = false
  render(<Footer />)

  expect(
    screen.getByText('记录工作与学习中的观察、思考和收获。')
  ).toBeInTheDocument()
  expect(
    screen.queryByRole('link', { name: /订阅 RSS/ })
  ).not.toBeInTheDocument()
})

it('supports expanding and dismissing nested navigation and restores focus', () => {
  render(<MenuList customMenu={menu} />)
  const mobileToggle = screen.getByRole('button', { name: '菜单' })
  fireEvent.click(mobileToggle)
  expect(mobileToggle).toHaveAttribute('aria-expanded', 'true')
  const trigger = screen.getByRole('button', { name: '往期整理' })
  expect(
    screen.queryByRole('link', { name: '文章分类' })
  ).not.toBeInTheDocument()
  fireEvent.click(trigger)
  const category = screen.getByRole('link', { name: '文章分类' })
  expect(category).toHaveAttribute('aria-current', 'page')
  category.focus()
  fireEvent.keyDown(category, { key: 'Escape' })
  expect(trigger).toHaveFocus()
  expect(trigger).toHaveAttribute('aria-expanded', 'false')
  expect(mobileToggle).toHaveAttribute('aria-expanded', 'true')
  fireEvent.keyDown(trigger, { key: 'Escape' })
  expect(mobileToggle).toHaveFocus()
  expect(mobileToggle).toHaveAttribute('aria-expanded', 'false')
})

it('closes the mobile menu on navigation and removes its route listener', () => {
  const { unmount } = render(<MenuList customMenu={menu} />)
  fireEvent.click(screen.getByRole('button', { name: '菜单' }))
  const close = events.on.mock.calls.at(-1)[1]
  act(() => close())
  expect(screen.getByRole('button', { name: '菜单' })).toHaveAttribute(
    'aria-expanded',
    'false'
  )
  unmount()
  expect(events.off).toHaveBeenCalledWith('routeChangeStart', close)
})

it('keeps the remaining adjacent article reachable at either end of the list', () => {
  const next = {
    title: '下一篇文章',
    href: '/article/Existing_Case',
    slug: 'legacy'
  }
  const { rerender } = render(<ArticleAround next={next} />)
  expect(screen.getByRole('link')).toHaveAttribute('href', next.href)
  rerender(<ArticleAround prev={next} />)
  expect(screen.getByRole('link')).toHaveAttribute('href', next.href)
})

it('keeps utility actions reachable without custom links and closes on focus exit', () => {
  render(
    <>
      <MenuList customMenu={[]}>
        <button type='button'>切换外观</button>
      </MenuList>
      <button type='button'>正文操作</button>
    </>
  )
  const toggle = screen.getByRole('button', { name: '菜单' })
  fireEvent.click(toggle)
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  const utility = screen.getByRole('button', { name: '切换外观' })
  act(() => utility.focus())
  expect(toggle).toHaveAttribute('aria-expanded', 'true')
  act(() => screen.getByRole('button', { name: '正文操作' }).focus())
  expect(toggle).toHaveAttribute('aria-expanded', 'false')
})
