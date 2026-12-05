import throttle from '@/lib/utils/throttle'

beforeEach(() => {
  jest.useFakeTimers({ now: 1000 })
})

afterEach(() => jest.useRealTimers())

it('runs immediately and keeps the latest call for the trailing invocation', () => {
  const callback = jest.fn()
  const action = throttle(callback, 200)
  action('first')
  action('second')
  action('latest')
  expect(callback.mock.calls).toEqual([['first']])
  jest.advanceTimersByTime(200)
  expect(callback.mock.calls).toEqual([['first'], ['latest']])
})

it('cancels pending work when its owner is removed', () => {
  const callback = jest.fn()
  const action = throttle(callback, 200)
  action('mounted')
  action('pending')
  action.cancel()
  jest.runOnlyPendingTimers()
  expect(callback.mock.calls).toEqual([['mounted']])
  expect(jest.getTimerCount()).toBe(0)
})

it('can be cancelled repeatedly and starts a fresh window when reused', () => {
  const callback = jest.fn()
  const action = throttle(callback, 200)
  action.cancel()
  action('first')
  action('discarded')
  action.cancel()
  action.cancel()
  action('new')
  expect(callback.mock.calls).toEqual([['first'], ['new']])
  jest.runOnlyPendingTimers()
  expect(callback).toHaveBeenCalledTimes(2)
})
