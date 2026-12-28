import { render, screen } from '@testing-library/react'
import MyApp from '@/pages/_app'

jest.mock('@/hooks/useAdjustStyle', () => () => {})
jest.mock('@/components/ExternalPlugins', () => () => null)
jest.mock('@/components/PWAInstaller', () => () => null)
jest.mock('@/themes/theme', () => ({
  getBaseLayoutByTheme: () => () => null,
  isThemeQueryAllowed: () => false,
  resolveActiveTheme: ({ fallbackTheme }) => fallbackTheme
}))
jest.mock('@/lib/global', () => ({
  GlobalContextProvider: ({ children }) => <>{children}</>
}))
jest.mock('@/components/SEO', () => function MockSEO({ siteInfo, activeTheme }) {
  return <title data-theme={activeTheme}>{siteInfo.title}</title>
})

it('renders metadata even while the theme layout has not loaded', () => {
  render(
    <MyApp
      Component={() => <p>Article</p>}
      pageProps={{ siteInfo: { title: 'Blog metadata' } }}
    />
  )
  expect(
    screen.getByText('Blog metadata', { selector: 'title' })
  ).toBeInTheDocument()
  expect(
    screen.getByText('Blog metadata', { selector: 'title' })
  ).toHaveAttribute('data-theme', 'test')
  expect(screen.queryByText('Article')).not.toBeInTheDocument()
})
