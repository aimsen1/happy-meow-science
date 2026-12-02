import { Fragment, memo } from 'react'
import katex from 'katex'
import 'katex/contrib/mhchem'
import 'katex/dist/katex.min.css'

/** Inline $…$ and display $$…$$; surrounding prose stays escaped by React. */
export const FormulaText = memo(function FormulaText({ children }: { children: string }) {
  const segments = children.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g)
  return <>{segments.map((segment, index) => {
    if (index % 2 === 0) return <Fragment key={index}>{segment}</Fragment>
    const displayMode = segment.startsWith('$$')
    const delimiter = displayMode ? 2 : 1
    const html = katex.renderToString(segment.slice(delimiter, -delimiter), {
      displayMode, throwOnError: false, trust: false,
    })
    return <span key={index} className={displayMode ? undefined : 'formula-inline'} dangerouslySetInnerHTML={{ __html: html }} />
  })}</>
})
