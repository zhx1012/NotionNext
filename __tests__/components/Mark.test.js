jest.mock('@/lib/utils', () => ({ loadExternalResource: jest.fn() }))

const target = { element: 'span', className: 'simple-search-match' }
const originalMark = window.Mark
const originalRequestIdleCallback = window.requestIdleCallback
let replaceSearchResult
let loadExternalResource
let markRegExp
let unmark

beforeEach(() => {
  jest.resetModules()
  loadExternalResource = require('@/lib/utils').loadExternalResource
  loadExternalResource.mockResolvedValue(undefined)
  replaceSearchResult = require('@/components/Mark').default
  markRegExp = jest.fn()
  unmark = jest.fn(({ done }) => done())
  window.Mark = jest.fn().mockImplementation(() => ({ markRegExp, unmark }))
  window.requestIdleCallback = callback => {
    callback()
    return 1
  }
})

afterEach(() => {
  window.Mark = originalMark
  window.requestIdleCallback = originalRequestIdleCallback
})

it('ignores an obsolete query after the highlighting script loads', async () => {
  let finishLoading
  loadExternalResource.mockReturnValue(
    new Promise(resolve => {
      finishLoading = resolve
    })
  )
  let current = true
  const pending = replaceSearchResult({
    doms: document.createElement('div'),
    search: 'Python',
    target,
    isCurrent: () => current
  })

  current = false
  finishLoading()
  await pending
  expect(window.Mark).not.toHaveBeenCalled()
})

it('ignores an obsolete query after waiting for idle work', async () => {
  let finishIdle
  window.requestIdleCallback = callback => {
    finishIdle = callback
    return 1
  }
  let current = true
  const pending = replaceSearchResult({
    doms: document.createElement('div'),
    search: 'Python',
    target,
    isCurrent: () => current
  })

  await Promise.resolve()
  current = false
  finishIdle()
  await pending
  expect(window.Mark).not.toHaveBeenCalled()
})

it('removes only its own highlighting before marking the current query', async () => {
  await replaceSearchResult({
    doms: document.createElement('div'),
    search: 'C++',
    target
  })

  expect(unmark).toHaveBeenCalledWith({
    element: 'span',
    className: 'simple-search-match',
    done: expect.any(Function)
  })
  expect(markRegExp).toHaveBeenCalledWith(expect.any(RegExp), target)
  const expression = markRegExp.mock.calls[0][0]
  expect(expression.test('C++')).toBe(true)
  expression.lastIndex = 0
  expect(expression.test('CCC')).toBe(false)
})

it('rechecks the query before a delayed unmark callback starts highlighting', async () => {
  let finishUnmark
  let current = true
  unmark.mockImplementation(({ done }) => {
    finishUnmark = done
  })
  await replaceSearchResult({
    doms: document.createElement('div'),
    search: 'Python',
    target,
    isCurrent: () => current
  })

  current = false
  finishUnmark()
  expect(markRegExp).not.toHaveBeenCalled()
})

it('keeps highlighting available to existing callers without scoped target options', async () => {
  const options = { separateWordSearch: false }
  await replaceSearchResult({
    doms: document.createElement('div'),
    search: 'Python',
    target: options
  })

  expect(unmark).not.toHaveBeenCalled()
  expect(markRegExp).toHaveBeenCalledWith(expect.any(RegExp), options)
})
