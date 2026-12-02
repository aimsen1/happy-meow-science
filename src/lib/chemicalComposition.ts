type AtomTotals = Record<string, number>

function addAtoms(target: AtomTotals, source: AtomTotals, multiplier: number) {
  for (const [element,count] of Object.entries(source)) target[element]=(target[element]??0)+count*multiplier
}

/** Count atoms in a formula unit, including bracketed groups and water of crystallization. */
export function atomCounts(notation: string): AtomTotals {
  const totals: AtomTotals={}
  const formula=notation.replace(/\s/g,'').replace(/\)n$/,')')
  for (const part of formula.split(/[·*]/)) {
    const [,coefficient='1',term]=part.match(/^(\d+)?(.+)$/)??[]
    if (!term) throw new Error('Empty chemical formula: '+notation)
    const tokens=[...term.matchAll(/([A-Z][a-z]?|\(|\))(\d*)/g)]
    if (tokens.map(token=>token[0]).join('')!==term) throw new Error('Invalid chemical formula: '+notation)
    const groups:AtomTotals[]=[{}]
    for (const [,token,digits] of tokens) {
      const count=Number(digits||1)
      if (token==='(') groups.push({})
      else if (token===')') {
        if (groups.length<2) throw new Error('Unexpected closing bracket: '+notation)
        addAtoms(groups[groups.length-2],groups.pop()!,count)
      } else {
        const group=groups[groups.length-1]
        group[token]=(group[token]??0)+count
      }
    }
    if (groups.length!==1) throw new Error('Missing closing bracket: '+notation)
    addAtoms(totals,groups[0],Number(coefficient))
  }
  return totals
}
