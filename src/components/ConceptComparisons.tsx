import { GitCompareArrows } from 'lucide-react'
import type { ConceptComparison } from '../types/curriculum'
import { FormulaText } from './FormulaText'
import './conceptComparisons.css'

export function ConceptComparisons({ comparisons }: { comparisons: readonly ConceptComparison[] }) {
  return <section className="concept-comparisons" aria-labelledby="concept-comparisons-heading">
    <h3 id="concept-comparisons-heading"><GitCompareArrows size={19} aria-hidden="true"/>易混概念对照</h3>
    {comparisons.map(({title,criterion,sides,check})=><article className="concept-comparison" key={title}>
      <h4>{title}</h4>
      <p className="comparison-rule"><strong>判断依据</strong><span><FormulaText>{criterion}</FormulaText></span></p>
      <div className="comparison-sides">
        {sides.map(side=><div className="comparison-side" key={side.label}>
          <h5><FormulaText>{side.label}</FormulaText></h5>
          <p><FormulaText>{side.explanation}</FormulaText></p>
          <p className="comparison-example"><strong>例子</strong>　<FormulaText>{side.example}</FormulaText></p>
        </div>)}
      </div>
      <div className="comparison-check">
        <p><strong>试着判断</strong>　<FormulaText>{check.question}</FormulaText></p>
        <details><summary>查看判断过程</summary><p><FormulaText>{check.answer}</FormulaText></p></details>
      </div>
    </article>)}
  </section>
}
