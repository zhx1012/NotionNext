import * as React from 'react'

import Katex from '@/components/KatexReact'
import { getBlockTitle } from 'notion-utils'
import Head from 'next/head'
import mainFont from 'katex/dist/fonts/KaTeX_Main-Regular.woff2'
import mathFont from 'katex/dist/fonts/KaTeX_Math-Italic.woff2'

const katexSettings = {
  throwOnError: false,
  strict: false
}

/**
 * 数学公式
 * @param {} param0
 * @returns
 */
export const Equation = ({ block, math, inline = false, className, ...rest }) => {
  math = math || getBlockTitle(block, null)
  if (!math) return null

  return (
    <>
      <Head>
        <link key='katex-main-font' rel='preload' href={mainFont} as='font' type='font/woff2' crossOrigin='anonymous' />
        <link key='katex-math-font' rel='preload' href={mathFont} as='font' type='font/woff2' crossOrigin='anonymous' />
      </Head>
      <span
        className={`notion-equation ${inline ? 'notion-equation-inline' : 'notion-equation-block'} ${className || ''}`}
      >
        <Katex math={math} settings={katexSettings} {...rest} block={!inline} as='span' />
      </span>
    </>
  )
}
