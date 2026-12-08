/** @jest-environment node */

import { NextRequest } from 'next/server'

jest.mock('@clerk/nextjs/server', () => ({
  clerkMiddleware: jest.fn(handler => handler),
  createRouteMatcher: routes => request => routes.some(route =>
    new RegExp(`^${route}$`).test(request.nextUrl.pathname)
  )
}))
jest.mock('@/lib/utils', () => ({
  checkStrIsNotionId: () => false,
  getLastPartOfUrl: path => path.split('/').pop()
}))
jest.mock('notion-utils', () => ({ idToUuid: id => id }))
jest.mock('@/blog.config', () => ({ UUID_REDIRECT: false }))

const originalKey = process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
const request = path => new NextRequest(`https://example.com${path}`)
const loadMiddleware = enabled => {
  jest.resetModules()
  if (enabled) process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY = 'test-key'
  else delete process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  return require('../middleware').default
}
const authFor = (userId, role = null) => Object.assign(jest.fn().mockResolvedValue({ userId }), {
  protect: jest.fn(async options => {
    if (options?.role && options.role !== role) throw new Error('Forbidden')
  })
})

afterEach(() => {
  if (originalKey === undefined) delete process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
  else process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY = originalKey
})

describe('Clerk middleware migration', () => {
  it('keeps the existing no-Clerk path without invoking the SDK middleware', async () => {
    const middleware = loadMiddleware(false)
    const response = await middleware(request('/'), {})
    expect(response.headers.get('x-middleware-next')).toBe('1')
    expect(require('@clerk/nextjs/server').clerkMiddleware).not.toHaveBeenCalled()
  })

  it('redirects signed-out dashboard visitors and preserves the destination', async () => {
    const middleware = loadMiddleware(true)
    const response = await middleware(authFor(null), request('/dashboard/settings'))
    const destination = new URL(response.headers.get('location'))
    expect(response.status).toBe(307)
    expect(destination.pathname).toBe('/sign-in')
    expect(destination.searchParams.get('redirectTo')).toBe('https://example.com/dashboard/settings')
  })

  it('waits for async authentication before allowing a signed-in dashboard visitor', async () => {
    const middleware = loadMiddleware(true)
    const response = await middleware(authFor('user-test'), request('/dashboard'))
    expect(response.headers.get('x-middleware-next')).toBe('1')
    expect(response.headers.get('location')).toBeNull()
  })

  it('does not continue an admin request when the asynchronous protection rejects', async () => {
    const middleware = loadMiddleware(true)
    const auth = authFor('user-test')
    auth.protect.mockRejectedValue(new Error('Forbidden'))
    await expect(middleware(auth, request('/admin/acme/memberships'))).rejects.toThrow('Forbidden')
    expect(auth.protect).toHaveBeenCalledTimes(1)
  })

  it('allows only the active organization admin through management routes', async () => {
    const middleware = loadMiddleware(true)
    const auth = authFor('user-test', 'org:admin')
    await middleware(auth, request('/admin/acme/domain'))
    expect(auth.protect).toHaveBeenCalledWith({ role: 'org:admin' })
    for (const role of ['org:member', 'org:custom', null]) {
      await expect(middleware(authFor('user-test', role), request('/admin/acme/domain'))).rejects.toThrow('Forbidden')
    }
  })

  it('keeps public article requests outside the admin permission gate', async () => {
    const middleware = loadMiddleware(true)
    const auth = authFor(null)
    const response = await middleware(auth, request('/article/public-note'))
    expect(response.headers.get('x-middleware-next')).toBe('1')
    expect(auth.protect).not.toHaveBeenCalled()
  })
})
