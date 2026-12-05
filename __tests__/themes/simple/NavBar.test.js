import { fireEvent, render, screen } from '@testing-library/react'
import NavBar from '@/themes/simple/components/NavBar'

const push = jest.fn()
jest.mock('next/router', () => ({ useRouter: () => ({ push }) }))
jest.mock('@/themes/simple', () => ({
  useSimpleGlobal: () => ({ searchModal: { current: null } })
}))
jest.mock('@/themes/simple/components/MenuList', () => ({
  MenuList: () => <span>Menu</span>
}))
jest.mock('@/lib/config', () => ({ siteConfig: () => false }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    locale: { NAV: { SEARCH: '搜索' }, SEARCH: { ARTICLES: '搜索文章' } }
  })
}))

it('opens search from the keyboard-accessible button and encodes the query', () => {
  render(<NavBar />)
  fireEvent.click(screen.getByRole('button', { name: '搜索' }))
  const input = screen.getByRole('searchbox')
  fireEvent.change(input, { target: { value: '  a/b?  ' } })
  fireEvent.compositionStart(input)
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(push).not.toHaveBeenCalled()
  fireEvent.compositionEnd(input)
  fireEvent.keyDown(input, { key: 'Enter' })
  expect(push).toHaveBeenCalledWith('/search/a%2Fb%3F')
})

it('closes inline search on Escape and returns focus to its trigger', () => {
  render(<NavBar />)
  fireEvent.click(screen.getByRole('button', { name: '搜索' }))
  fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Escape' })
  expect(screen.queryByRole('searchbox')).not.toBeInTheDocument()
  expect(screen.getByRole('button', { name: '搜索' })).toHaveFocus()
})
