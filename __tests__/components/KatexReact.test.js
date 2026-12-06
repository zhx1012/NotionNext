/** @jest-environment node */
import React from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import TeX from '@/components/KatexReact'
import { Equation } from '@/components/Equation'

jest.mock('notion-utils', () => ({ getBlockTitle: () => '' }))

it('renders accessible mathematics in the initial HTML without an effect', () => {
  const html = renderToStaticMarkup(<TeX math='x^2 + y^2 = z^2' block />)
  expect(html).toContain('class="katex"')
  expect(html).toContain('<math')
  expect(html).toContain('katex-display')
})

it('keeps inline mathematics inline and removes false button semantics', () => {
  const html = renderToStaticMarkup(<Equation math='x+1' inline />)
  expect(html).toContain('notion-equation-inline')
  expect(html).toContain('class="katex"')
  expect(html).not.toContain('katex-display')
  expect(html).not.toContain('role="button"')
  expect(html).not.toContain('tabindex')
})

it('keeps block equations in display mode', () => {
  expect(renderToStaticMarkup(<Equation math='x+1' />)).toContain('katex-display')
})

it('supports the caller error renderer without breaking server rendering', () => {
  const html = renderToStaticMarkup(<TeX math={'\\invalidMacro'} renderError={() => <span>Invalid formula</span>} />)
  expect(html).toBe('<span>Invalid formula</span>')
})
