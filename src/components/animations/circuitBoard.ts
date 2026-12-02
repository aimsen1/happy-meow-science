import { partIds, type Lead, type PartId, type Terminal } from './circuitWorkbenchModel'

export type BoardPoint = readonly [number, number]
export type BoardLayout = Record<PartId, BoardPoint>
export const boardWidth = 60
export const boardHeight = 32
export const boardUnit = 12
export const initialLayout: BoardLayout = {
  source: [11, 7], switch: [30, 7], ammeter: [49, 7],
  lamp: [49, 18], resistor1: [28, 18], resistor2: [11, 25],
}
export const branchLayout: BoardLayout = { ...initialLayout, lamp: [44, 17], resistor1: [44, 25] }
export const mixedLayout: BoardLayout = { ...branchLayout, resistor2: [18, 19] }

export function terminalPoint(terminal: Terminal, layout: BoardLayout): BoardPoint {
  const [part, side] = terminal.split(':') as [PartId, 'a' | 'b']
  const [x, y] = layout[part]
  return [x + (side === 'a' ? -6 : 6), y]
}

export function movePart(layout: BoardLayout, part: PartId, x: number, y: number): BoardLayout {
  const target: BoardPoint = [Math.max(8, Math.min(52, Math.round(x))), Math.max(5, Math.min(27, Math.round(y)))]
  const overlap = partIds.some(other => {
    const [ox, oy] = layout[other]
    return other !== part && Math.abs(ox - target[0]) < 16 && Math.abs(oy - target[1]) < 7
  })
  const [oldX, oldY] = layout[part]
  return overlap || (oldX === target[0] && oldY === target[1]) ? layout : { ...layout, [part]: target }
}

const stride = boardWidth + 1
const cells = stride * (boardHeight + 1)
const encode = ([x, y]: BoardPoint) => x + y * stride
const decode = (code: number): BoardPoint => [code % stride, Math.floor(code / stride)]
const distance = (from: BoardPoint, to: BoardPoint) => Math.abs(from[0] - to[0]) + Math.abs(from[1] - to[1])

function route(start: BoardPoint, end: BoardPoint, blocked: Set<number>, occupied: Set<number>, avoidWires: boolean) {
  const startKey = encode(start)
  const endKey = encode(end)
  const previous = new Int16Array(cells).fill(-1)
  const queue = [startKey]
  previous[startKey] = startKey
  for (let i = 0; i < queue.length; i++) {
    const key = queue[i]
    if (key === endKey) {
      const path = [end]
      for (let step = key; step !== startKey;) {
        step = previous[step]
        path.push(decode(step))
      }
      return path.reverse()
    }
    const [x, y] = decode(key)
    const directions: BoardPoint[] = [[x+1,y],[x-1,y],[x,y+1],[x,y-1]]
    directions.sort((a,b) => distance(a,end) - distance(b,end))
    for (const point of directions) {
      if (point[0] < 2 || point[0] > boardWidth-2 || point[1] < 2 || point[1] > boardHeight-2) continue
      const next = encode(point)
      if (previous[next] !== -1 || (next !== endKey && (blocked.has(next) || (avoidWires && occupied.has(next))))) continue
      previous[next] = key
      queue.push(next)
    }
  }
  return undefined
}

function roundCorners(points: BoardPoint[]) {
  const corners = points.filter((point,i) => i === 0 || i === points.length-1 ||
    (points[i-1][0] !== points[i+1][0] && points[i-1][1] !== points[i+1][1]))
  const px = (p: BoardPoint) => p.map(n=>n*boardUnit).join(' ')
  let path = 'M' + px(corners[0])
  for (let i=1;i<corners.length-1;i++) {
    const [before,corner,after] = corners.slice(i-1,i+2)
    const move = (toward: BoardPoint) => [
      corner[0]*boardUnit+Math.sign(toward[0]-corner[0])*5,
      corner[1]*boardUnit+Math.sign(toward[1]-corner[1])*5,
    ].join(' ')
    path += 'L' + move(before) + 'Q' + px(corner) + ' ' + move(after)
  }
  return path + 'L' + px(corners.at(-1)!)
}

export function routeLeads(leads: readonly Lead[], layout: BoardLayout) {
  const blocked = new Set<number>()
  for (const [x,y] of Object.values(layout)) {
    for (let dx=-5;dx<=5;dx++) for (let dy=-2;dy<=2;dy++) blocked.add(encode([x+dx,y+dy]))
    blocked.add(encode([x-6,y]))
    blocked.add(encode([x+6,y]))
  }
  const occupied = new Set<number>()
  return leads.map(([a,b]) => {
    const start = terminalPoint(a,layout)
    const end = terminalPoint(b,layout)
    const path = route(start,end,blocked,occupied,true) ?? route(start,end,blocked,occupied,false) ?? [start,end]
    path.forEach(point=>occupied.add(encode(point)))
    return roundCorners(path)
  })
}
