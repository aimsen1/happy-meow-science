import type { Net } from '../../data/math/cubeNets'

type Vector = readonly [x: number, y: number, z: number]
interface Frame { center: Vector; right: Vector; down: Vector; normal: Vector }
type Hinge = { face: number; parent: number; dx: number; dy: number }

export const add = (a: Vector, b: Vector): Vector => [a[0]+b[0], a[1]+b[1], a[2]+b[2]]
export const scale = (v: Vector, k: number): Vector => [v[0]*k, v[1]*k, v[2]*k]
const dot = (a: Vector, b: Vector) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const cross = (a: Vector, b: Vector): Vector => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]]
const root: Frame = { center:[0,0,0], right:[1,0,0], down:[0,1,0], normal:[0,0,1] }

export function hingesFor(net: Net): Hinge[] {
  const visited = new Set([net.base])
  const order = [net.base]
  const hinges: Hinge[] = []
  // Each supplied pattern is a tree of edge-connected squares. Parents fold before descendants.
  for (const parent of order) {
    const [px,py] = net.cells[parent]
    net.cells.forEach(([x,y], face) => {
      if (visited.has(face) || Math.abs(x-px)+Math.abs(y-py)!==1) return
      visited.add(face)
      order.push(face)
      hinges.push({ face, parent, dx:x-px, dy:y-py })
    })
  }
  return hinges
}

export function foldFrames(net: Net, hinges: Hinge[], progress: number): Frame[] {
  const frames: Frame[] = []
  frames[net.base] = root
  hinges.forEach(({ face,parent,dx,dy }, index) => {
    const { center,right,down,normal } = frames[parent]
    const turn = Math.min(1, Math.max(0, progress * hinges.length - index)) * Math.PI / 2
    const childRight = dx ? add(scale(right,Math.cos(turn)),scale(normal,dx*Math.sin(turn))) : right
    const childDown = dy ? add(scale(down,Math.cos(turn)),scale(normal,dy*Math.sin(turn))) : down
    // The parent and child centers are each half a side away from the same hinge.
    const offset = dx ? scale(add(right,childRight),dx/2) : scale(add(down,childDown),dy/2)
    frames[face] = { center:add(center,offset), right:childRight, down:childDown, normal:cross(childRight,childDown) }
  })
  return frames
}

export function corners({ center,right,down }: Frame): Vector[] {
  const cornerOffsets = [[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]
  return cornerOffsets.map(([x,y]) => add(center, add(scale(right,x),scale(down,y))))
}

export function faceRelations(frames: Frame[]) {
  const opposite: [number,number][] = []
  const overlapping: [number,number][] = []
  frames.forEach((frame, face) => frames.slice(face+1).forEach((other, offset) => {
    const match: [number,number] = [face,face+offset+1]
    const alignment = dot(frame.normal,other.normal)
    if (alignment < -.99) opposite.push(match)
    if (alignment > .99) overlapping.push(match)
  }))
  return { opposite, overlapping }
}

export function viewPoint([x,y,z]: Vector, yaw: number, pitch: number): Vector {
  const aroundY = x*Math.cos(yaw) + z*Math.sin(yaw)
  const depth = z*Math.cos(yaw) - x*Math.sin(yaw)
  return [aroundY, y*Math.cos(pitch)-depth*Math.sin(pitch), y*Math.sin(pitch)+depth*Math.cos(pitch)]
}
