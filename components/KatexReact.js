import KaTeX from 'katex'
import { memo, useMemo } from 'react'

/**
 * 数学公式
 * @param {*} param0
 * @returns
 */
const TeX = ({
  children,
  math,
  block,
  errorColor,
  renderError,
  settings,
  as: asComponent,
  ...props
}) => {
  const Component = asComponent || (block ? 'div' : 'span')
  const content = (children ?? math)
  const state = useMemo(() => {
    try {
      const innerHtml = KaTeX.renderToString(content, {
        displayMode: Boolean(block),
        errorColor,
        throwOnError: !!renderError,
        ...settings
      })

      return { innerHtml }
    } catch (error) {
      if (error instanceof KaTeX.ParseError || error instanceof TypeError) {
        return { error }
      } else {
        throw error
      }
    }
  }, [block, content, errorColor, renderError, settings])

  if (state.error) {
    return renderError ? renderError(state.error) : <Component {...props}>{state.error.message}</Component>
  }

  return (
    <Component
      {...props}
      dangerouslySetInnerHTML={{ __html: state.innerHtml }}
    />
  )
}

export default memo(TeX)
