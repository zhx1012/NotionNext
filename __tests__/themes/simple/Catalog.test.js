import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import Catalog from '@/themes/simple/components/Catalog'

// Use the real throttle alias used by the production webpack build.
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: { COMMON: { TABLE_OF_CONTENTS: '目录' } } })
}))

const post = {
  id: 'one',
  toc: [{ id: 'first', text: '第一节', indentLevel: 0 }]
}

beforeEach(() => jest.useFakeTimers({ now: 1000 }))
afterEach(() => jest.useRealTimers())

it('survives home-to-article, article-to-article and return-home cleanup', () => {
  const { rerender, unmount } = render(<Catalog />)
  rerender(<Catalog post={post} />)
  expect(screen.getByRole('link', { name: '第一节' })).toHaveAttribute('href', '#first')
  fireEvent.scroll(window)
  rerender(<Catalog post={{ id: 'two', toc: [{ id: 'next', text: '下一节', indentLevel: 0 }] }} />)
  expect(screen.getByRole('link', { name: '下一节' })).toHaveAttribute('href', '#next')
  expect(screen.queryByRole('link', { name: '第一节' })).not.toBeInTheDocument()
  rerender(<Catalog />)
  unmount()
  act(() => jest.runOnlyPendingTimers())
  expect(jest.getTimerCount()).toBe(0)
})

it('cleans up queued scroll work and listeners across StrictMode remounts', () => {
  const { unmount } = render(<StrictMode><Catalog post={post} /></StrictMode>)
  fireEvent.scroll(window)
  expect(jest.getTimerCount()).toBeGreaterThan(0)
  unmount()
  expect(jest.getTimerCount()).toBe(0)
  fireEvent.scroll(window)
  expect(jest.getTimerCount()).toBe(0)
})
