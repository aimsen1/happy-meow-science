import { FormulaText } from './FormulaText'

export const chemicalText = (value:string) => '$\\ce{'+value+'}$'

const conditionMarks: Readonly<Record<string,string>> = {peroxide:'MnO₂',chlorate:'MnO₂、加热'}

export function ChemicalEquation({id,equation,conditions}:{id:string;equation:string;conditions:string}) {
  const [reactants,products]=equation.split(' = ')
  const mark=conditionMarks[id]??conditions.match(/^(点燃|加热|高温|通电|酶参与)/)?.[0]
  return <div className="chem-equation chem-balanced">
    <span><FormulaText>{chemicalText(reactants)}</FormulaText></span>
    <span className="chem-equality">
      {mark&&<small>{mark}</small>}
      <span>=</span>
    </span>
    <span><FormulaText>{chemicalText(products)}</FormulaText></span>
  </div>
}
