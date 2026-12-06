import { getStaticPaths as keywordPaths } from '@/pages/search/[keyword]'
import { getStaticPaths as paginatedPaths } from '@/pages/search/[keyword]/page/[page]'

jest.mock('@/lib/db/SiteDataApi', () => ({ fetchGlobalAllData: jest.fn() }))
jest.mock('@/themes/theme', () => ({ DynamicLayout: () => null }))
jest.mock('@/lib/cache/cache_manager', () => ({ getDataFromCache: jest.fn() }))
jest.mock('@/lib/db/notion/getPostBlocks', () => ({ getPageBlockCacheKey: jest.fn() }))

const originalExport = process.env.EXPORT
afterEach(() => {
  if (originalExport === undefined) delete process.env.EXPORT
  else process.env.EXPORT = originalExport
})

it.each([keywordPaths, paginatedPaths])('waits for complete search props on a cold request', getPaths => {
  delete process.env.EXPORT
  expect(getPaths().fallback).toBe('blocking')
})

it.each([keywordPaths, paginatedPaths])('uses only prebuilt paths for a static export', getPaths => {
  process.env.EXPORT = 'true'
  expect(getPaths().fallback).toBe(false)
})
