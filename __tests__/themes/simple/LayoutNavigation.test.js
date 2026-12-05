import { act, render, screen } from '@testing-library/react'
import { LayoutBase } from '@/themes/simple'

let loading = false
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('@/components/NotionPage', () => () => null)
jest.mock('@/components/GoogleAdsense', () => ({ AdSlot: () => null }))
jest.mock('@/themes/simple/style', () => ({ Style: () => null }))
jest.mock('@/lib/global', () => ({
  getGlobalSnapshot: () => ({ NOTION_CONFIG: { AUTHOR: 'Max' } }),
  useGlobal: () => ({
    onLoading: loading,
    fullWidth: false,
    NOTION_CONFIG: {},
    locale: require('@/lib/lang/en-US').default
  })
}))

beforeEach(() => {
  loading = false
  jest.useFakeTimers()
})
afterEach(() => jest.useRealTimers())

it('keeps the current page readable during pending or cancelled navigation', () => {
  const { rerender } = render(<LayoutBase><h1>Current article</h1></LayoutBase>)
  expect(screen.getByRole('heading', { name: 'Current article' })).toBeVisible()
  loading = true
  rerender(<LayoutBase><h1>Current article</h1></LayoutBase>)
  act(() => jest.advanceTimersByTime(1000))
  expect(screen.getByText('Current article')).toBeVisible()
  expect(document.querySelector('[aria-busy="true"]')).toContainElement(screen.getByText('Current article'))
  loading = false
  rerender(<LayoutBase><h1>Current article</h1></LayoutBase>)
  expect(screen.getByRole('heading', { name: 'Current article' })).toBeVisible()
  expect(document.querySelector('[aria-busy="true"]')).not.toBeInTheDocument()
})

it('keeps each replacement page visible across repeated route changes', () => {
  const { rerender } = render(<LayoutBase><h1>Home</h1></LayoutBase>)
  for (const title of ['Article one', 'Article two', 'Home']) {
    loading = true
    rerender(<LayoutBase><h1>{title}</h1></LayoutBase>)
    expect(screen.getByText(title)).toBeVisible()
    loading = false
    rerender(<LayoutBase><h1>{title}</h1></LayoutBase>)
    act(() => jest.advanceTimersByTime(1000))
    expect(screen.getByRole('heading', { name: title })).toBeVisible()
  }
})
