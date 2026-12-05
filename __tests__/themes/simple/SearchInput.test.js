import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import SearchInput from '@/themes/simple/components/SearchInput'

const push = jest.fn()

jest.mock('next/router', () => ({ useRouter: () => ({ push }) }))
jest.mock('@/lib/global', () => ({
  useGlobal: () => ({
    locale: { SEARCH: { ARTICLES: '搜索文章' }, NAV: { SEARCH: '搜索' } }
  })
}))

beforeEach(() => push.mockResolvedValue(true))

it('searches a trimmed keyword as one encoded path segment', async () => {
  render(<SearchInput />)
  fireEvent.change(screen.getByRole('searchbox'), {
    target: { value: '  C++ / 中文?  ' }
  })
  fireEvent.keyDown(screen.getByRole('searchbox'), { key: 'Enter' })
  await waitFor(() =>
    expect(push).toHaveBeenCalledWith(
      '/search/C%2B%2B%20%2F%20%E4%B8%AD%E6%96%87%3F'
    )
  )
})

it('does not navigate when Enter confirms an IME composition', async () => {
  render(<SearchInput keyword='中文' />)
  const input = screen.getByRole('searchbox')
  fireEvent.compositionStart(input)
  fireEvent.keyDown(input, { key: 'Enter', isComposing: true })
  expect(push).not.toHaveBeenCalled()
  fireEvent.compositionEnd(input)
  fireEvent.keyDown(input, { key: 'Enter', keyCode: 229 })
  expect(push).not.toHaveBeenCalled()
  fireEvent.keyDown(input, { key: 'Enter' })
  await waitFor(() => expect(push).toHaveBeenCalledTimes(1))
})

it('supports clearing, empty search, and keyword changes after navigation', async () => {
  const { rerender } = render(<SearchInput keyword='Python' />)
  const input = screen.getByRole('searchbox', { name: '搜索文章' })
  expect(input).toHaveValue('Python')
  rerender(<SearchInput keyword='Notion' />)
  expect(input).toHaveValue('Notion')
  fireEvent.click(screen.getByRole('button', { name: 'Clear' }))
  expect(input).toHaveValue('')
  expect(input).toHaveFocus()
  fireEvent.click(screen.getByRole('button', { name: '搜索' }))
  await waitFor(() => expect(push).toHaveBeenCalledWith('/search'))
})

it('allows another search after a cancelled navigation', async () => {
  push.mockRejectedValueOnce({ cancelled: true })
  render(<SearchInput keyword='Python' />)
  const button = screen.getByRole('button', { name: '搜索' })
  fireEvent.click(button)
  await waitFor(() => expect(button).toBeEnabled())
  fireEvent.click(button)
  await waitFor(() => expect(push).toHaveBeenCalledTimes(2))
})
