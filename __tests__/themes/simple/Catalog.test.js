import { StrictMode } from 'react'
import { act, fireEvent, render, screen } from '@testing-library/react'
import Catalog, { getCatalogItems } from '@/themes/simple/components/Catalog'

// Use the real throttle alias used by the production webpack build.
jest.mock('notion-utils', () => ({ uuidToId: id => id.replaceAll('-', '') }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({ locale: { COMMON: { TABLE_OF_CONTENTS: '目录' } } })
}))

const post = {
  id: 'one',
  toc: [{ id: 'first', text: '第一节', indentLevel: 0 }]
}

it('filters empty and legacy headings before rendering the catalog', () => {
  const visibleItem = { id: 'visible', text: '保留此节', indentLevel: 0 }
  const legacyPost = {
    toc: [
      { id: 'empty', text: '', indentLevel: 0 },
      { id: 'whitespace', text: '   ', indentLevel: 0 },
      { id: 'missing', indentLevel: 0 },
      null,
      visibleItem
    ]
  }

  expect(getCatalogItems(legacyPost)).toEqual([visibleItem])

  const { container } = render(<Catalog post={legacyPost} />)
  expect(screen.getByRole('link', { name: '保留此节' })).toHaveAttribute(
    'href',
    '#visible'
  )
  expect(container.querySelectorAll('.catalog-item')).toHaveLength(1)
})

it('does not render a catalog when every legacy heading is blank', () => {
  const { container } = render(
    <Catalog
      post={{
        toc: [
          { id: 'empty', text: '', indentLevel: 0 },
          { id: 'whitespace', text: '  ', indentLevel: 0 },
          { id: 'missing' }
        ]
      }}
    />
  )

  expect(container.querySelector('.simple-catalog')).not.toBeInTheDocument()
})

it('tracks active sections and scrolls the sidebar in both directions', () => {
  const { container, getByRole } = render(
    <div>
      <h2 className='notion-h' data-id='first' />
      <h2 className='notion-h' data-id='second' />
      <aside className='simple-sidebar-article'>
        <Catalog
          post={{
            toc: [
              { id: 'first', text: '第一节', indentLevel: 0 },
              { id: 'second', text: '第二节', indentLevel: 0 }
            ]
          }}
        />
      </aside>
    </div>
  )

  const [firstHeading, secondHeading] = container.querySelectorAll('.notion-h')
  const sidebar = container.querySelector('.simple-sidebar-article')
  firstHeading.getBoundingClientRect = () => ({ top: 300, bottom: 320 })
  secondHeading.getBoundingClientRect = () => ({ top: 500, bottom: 520 })
  sidebar.getBoundingClientRect = () => ({ top: 32, bottom: 152 })
  const secondLink = getByRole('link', { name: '第二节' })
  secondLink.getBoundingClientRect = () => ({ top: 170, bottom: 190 })

  firstHeading.getBoundingClientRect = () => ({ top: -300, bottom: -280 })
  secondHeading.getBoundingClientRect = () => ({ top: 100, bottom: 120 })
  fireEvent.scroll(window)
  act(() => jest.advanceTimersByTime(200))

  expect(secondLink).toHaveAttribute('aria-current', 'location')
  expect(sidebar.scrollTop).toBe(38)

  const firstLink = getByRole('link', { name: '第一节' })
  firstLink.getBoundingClientRect = () => ({ top: 20, bottom: 40 })
  firstHeading.getBoundingClientRect = () => ({ top: 100, bottom: 120 })
  secondHeading.getBoundingClientRect = () => ({ top: 500, bottom: 520 })
  fireEvent.scroll(window)
  act(() => jest.advanceTimersByTime(200))

  expect(firstLink).toHaveAttribute('aria-current', 'location')
  expect(secondLink).not.toHaveAttribute('aria-current', 'location')
  expect(sidebar.scrollTop).toBe(26)
})

it('ignores blank and announcement headings when selecting the current section', () => {
  render(
    <div>
      <h2 className='notion-h' data-id='first' />
      <h2 className='notion-h' data-id='blank'>
        {'  '}
      </h2>
      <aside className='simple-sidebar-article'>
        <Catalog
          post={{
            toc: [
              { id: 'first', text: '第一节', indentLevel: 0 },
              { id: 'blank', text: '  ', indentLevel: 0 }
            ]
          }}
        />
        <h2 className='notion-h' data-id='announcement'>
          公告标题
        </h2>
      </aside>
    </div>
  )

  expect(screen.getByRole('link', { name: '第一节' })).toHaveAttribute(
    'aria-current',
    'location'
  )
  fireEvent.scroll(window)
  act(() => jest.advanceTimersByTime(200))
  expect(screen.getByRole('link', { name: '第一节' })).toHaveAttribute(
    'aria-current',
    'location'
  )
})

beforeEach(() => jest.useFakeTimers({ now: 1000 }))
afterEach(() => jest.useRealTimers())

it('survives home-to-article, article-to-article and return-home cleanup', () => {
  const { rerender, unmount } = render(<Catalog />)
  rerender(<Catalog post={post} />)
  expect(screen.getByRole('link', { name: '第一节' })).toHaveAttribute(
    'href',
    '#first'
  )
  fireEvent.scroll(window)
  rerender(
    <Catalog
      post={{
        id: 'two',
        toc: [{ id: 'next', text: '下一节', indentLevel: 0 }]
      }}
    />
  )
  expect(screen.getByRole('link', { name: '下一节' })).toHaveAttribute(
    'href',
    '#next'
  )
  expect(screen.queryByRole('link', { name: '第一节' })).not.toBeInTheDocument()
  rerender(<Catalog />)
  unmount()
  act(() => jest.runOnlyPendingTimers())
  expect(jest.getTimerCount()).toBe(0)
})

it('cleans up queued scroll work and listeners across StrictMode remounts', () => {
  const { unmount } = render(
    <StrictMode>
      <Catalog post={post} />
    </StrictMode>
  )
  fireEvent.scroll(window)
  expect(jest.getTimerCount()).toBeGreaterThan(0)
  unmount()
  expect(jest.getTimerCount()).toBe(0)
  fireEvent.scroll(window)
  expect(jest.getTimerCount()).toBe(0)
})
