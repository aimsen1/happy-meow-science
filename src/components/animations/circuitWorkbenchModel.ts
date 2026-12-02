export const parts = {
  source: '电源',
  switch: '开关',
  lamp: '灯泡',
  resistor1: '电阻 R₁',
  resistor2: '电阻 R₂',
  ammeter: '电流表',
} as const

export type PartId = keyof typeof parts
export type Terminal = `${PartId}:${'a' | 'b'}`
export type Lead = readonly [Terminal, Terminal]
export const partIds = Object.keys(parts) as PartId[]
const terminals = partIds.flatMap<Terminal>(part => [`${part}:a`, `${part}:b`])
const loadIds = ['lamp', 'resistor1', 'resistor2', 'ammeter'] as const
type LoadId = typeof loadIds[number]

export const presets = {
  series: [
    ['source:a', 'switch:a'], ['switch:b', 'ammeter:a'], ['ammeter:b', 'lamp:a'],
    ['lamp:b', 'resistor1:a'], ['resistor1:b', 'source:b'],
  ],
  parallel: [
    ['source:a', 'switch:a'], ['switch:b', 'ammeter:a'], ['ammeter:b', 'lamp:a'],
    ['lamp:a', 'resistor1:a'], ['lamp:b', 'resistor1:b'], ['lamp:b', 'source:b'],
  ],
  mixed: [
    ['source:a', 'switch:a'], ['switch:b', 'resistor2:a'], ['resistor2:b', 'ammeter:a'],
    ['ammeter:b', 'lamp:a'], ['lamp:a', 'resistor1:a'], ['lamp:b', 'resistor1:b'], ['lamp:b', 'source:b'],
  ],
} satisfies Record<string, Lead[]>

const sameLead = (lead: Lead, a: Terminal, b: Terminal) => (lead[0] === a && lead[1] === b) || (lead[0] === b && lead[1] === a)
export const hasLead = (leads: readonly Lead[], a: Terminal, b: Terminal) => leads.some(lead => sameLead(lead, a, b))

export function shortPath(leads: readonly Lead[], closed: boolean) {
  const visited = new Set<Terminal>(['source:a'])
  const queue: {node:Terminal; wires:number[]}[] = [{node:'source:a',wires:[]}]
  const edges: Lead[] = closed ? [...leads,['switch:a','switch:b']] : [...leads]
  for (const {node,wires} of queue) {
    if (node === 'source:b') return wires
    edges.forEach(([a,b],index)=>{
      const next = node === a ? b : node === b ? a : undefined
      if (!next || visited.has(next)) return
      visited.add(next)
      queue.push({node:next,wires:index < leads.length ? [...wires,index] : wires})
    })
  }
  return []
}

class Nodes {
  private links = new Map<Terminal, Terminal>()

  root(terminal: Terminal): Terminal {
    const parent = this.links.get(terminal)
    if (!parent) return terminal
    const root = this.root(parent)
    this.links.set(terminal, root)
    return root
  }

  join(a: Terminal, b: Terminal) {
    const rootA = this.root(a)
    const rootB = this.root(b)
    if (rootA !== rootB) this.links.set(rootA, rootB)
  }
}

// The matrix is positive definite after fixing the connected source terminals.
function eliminate(matrix: number[][]): number[] {
  for (let col = 0; col < matrix.length; col++) {
    const pivot = matrix[col]
    const coefficient = pivot[col]
    for (let i = col; i < pivot.length; i++) pivot[i] /= coefficient
    for (let row = 0; row < matrix.length; row++) {
      if (row === col) continue
      const factor = matrix[row][col]
      for (let i = col; i < pivot.length; i++) matrix[row][i] -= factor * pivot[i]
    }
  }
  return matrix.map(row => row[matrix.length])
}

export function solveCircuit(leads: readonly Lead[], voltage: number, closed: boolean, r1: number, r2: number) {
  const nodes = new Nodes()
  leads.forEach(([a, b]) => nodes.join(a, b))
  if (closed) nodes.join('switch:a', 'switch:b')
  const positive = nodes.root('source:a')
  const negative = nodes.root('source:b')
  const resistance = { lamp: 10, resistor1: r1, resistor2: r2, ammeter: 0.05 }
  const loads = loadIds.map(id => ({
    id, a: nodes.root(`${id}:a`), b: nodes.root(`${id}:b`), resistance: resistance[id],
  }))
  const conductive = new Nodes()
  for (const { a, b } of loads) conductive.join(a, b)
  const connectedToSource = [conductive.root(positive), conductive.root(negative)]
  const short = positive === negative
  const potential = new Map<Terminal, number>()

  if (!short) {
    potential.set(positive, voltage)
    potential.set(negative, 0)
    const unknown = [...new Set(terminals.map(terminal => nodes.root(terminal)))].filter(node =>
      !potential.has(node) && connectedToSource.includes(conductive.root(node)),
    )
    const rowIndex = new Map(unknown.map((node, i) => [node, i]))
    const matrix = unknown.map(() => Array<number>(unknown.length + 1).fill(0))
    for (const { a, b, resistance: ohms } of loads) {
      if (a === b) continue
      const conductance = 1 / ohms
      for (const [from, to] of [[a, b], [b, a]]) {
        const row = rowIndex.get(from)
        if (row === undefined) continue
        matrix[row][row] += conductance
        const col = rowIndex.get(to)
        if (col === undefined) matrix[row][unknown.length] += conductance * (potential.get(to) ?? 0)
        else matrix[row][col] -= conductance
      }
    }
    eliminate(matrix).forEach((value, index) => potential.set(unknown[index], value))
  }

  const readings = Object.fromEntries(loads.map(load => {
    const drop = (potential.get(load.a) ?? 0) - (potential.get(load.b) ?? 0)
    const current = drop / load.resistance
    return [load.id, { voltage: drop, current, power: drop * current }]
  })) as Record<LoadId, { voltage: number; current: number; power: number }>
  const total = loads.reduce((sum, load) => sum + readings[load.id].current *
    (Number(load.a === positive) - Number(load.b === positive)), 0)

  function measure(a: Terminal, b: Terminal) {
    if (short) return null
    const nodeA = nodes.root(a)
    const nodeB = nodes.root(b)
    const valueA = potential.get(nodeA)
    const valueB = potential.get(nodeB)
    if (valueA !== undefined && valueB !== undefined) return valueA - valueB
    return conductive.root(nodeA) === conductive.root(nodeB) ? 0 : null
  }

  function leadCurrent(index: number) {
    if (short) return null
    const [a,b] = leads[index]
    const cut = new Nodes()
    leads.forEach(([left,right],i)=>{if(i!==index)cut.join(left,right)})
    if (closed) cut.join('switch:a','switch:b')
    const side = cut.root(a)
    if (side === cut.root(b)) return null
    function orientation(part: PartId) {
      return Number(cut.root(`${part}:a`) === side) - Number(cut.root(`${part}:b`) === side)
    }
    return total * orientation('source') - loadIds.reduce((sum,part)=>sum + readings[part].current * orientation(part),0)
  }

  return { short, total, readings, measure, leadCurrent }
}
