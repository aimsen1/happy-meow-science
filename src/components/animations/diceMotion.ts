type Vec = readonly [number, number, number]
type Spin = readonly [number, number, number, number]
export type DieFace = 1 | 2 | 3 | 4 | 5 | 6
export type DiceToss = { face: DieFace; yaw: number; turns: number; drift: number }

const half = 31
const up: Vec = [0, 0, 1]
const camera: Vec = [0, .81, .58643]
const vec = (x:number,y:number,z:number):Vec => [x,y,z]
const add = (a:Vec,b:Vec):Vec => [a[0]+b[0],a[1]+b[1],a[2]+b[2]]
const scale = (a:Vec,n:number):Vec => [a[0]*n,a[1]*n,a[2]*n]
const cross = (a:Vec,b:Vec):Vec => [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]
const dot = (a:Vec,b:Vec) => a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const faceNormals: Record<DieFace,Vec> = {
  1:[0,0,1], 2:[1,0,0], 3:[0,1,0], 4:[0,-1,0], 5:[-1,0,0], 6:[0,0,-1],
}
const pips: Record<DieFace,readonly (readonly [number,number])[]> = {
  1:[[0,0]], 2:[[-1,1],[1,-1]], 3:[[-1,1],[0,0],[1,-1]],
  4:[[-1,-1],[-1,1],[1,-1],[1,1]],
  5:[[-1,-1],[-1,1],[0,0],[1,-1],[1,1]],
  6:[[-1,-1],[-1,0],[-1,1],[1,-1],[1,0],[1,1]],
}
const corners = Array.from({length:8},(_,i)=>vec(i&1?half:-half,i&2?half:-half,i&4?half:-half))

const unit = (direction:Vec) => scale(direction,1/Math.hypot(...direction))
function axisSpin(axis:Vec, angle:number):Spin {
  const [x,y,z]=scale(unit(axis),Math.sin(angle/2))
  return [Math.cos(angle/2),x,y,z]
}
function combine(a:Spin,b:Spin):Spin {
  const [w,...u]=a
  const [t,...v]=b
  return [w*t-dot(u,v),...add(add(scale(v,w),scale(u,t)),cross(u,v))]
}
function rotate([w,...axis]:Spin, point:Vec):Vec {
  const twice=scale(cross(axis,point),2)
  return add(point,add(scale(twice,w),cross(axis,twice)))
}

function landed({face,yaw}:DiceToss) {
  const normal=faceNormals[face]
  const axis=face===6?vec(1,0,0):face===1?up:cross(normal,up)
  const angle=face===1?0:face===6?Math.PI:Math.PI/2
  return combine(axisSpin(up,yaw),axisSpin(axis,angle))
}

export function randomDie():DieFace {
  return (1+Math.floor(Math.random()*6)) as DieFace
}

function bounce(t:number,start:number,end:number,height:number) {
  const p=(t-start)/(end-start)
  return p>0&&p<1?4*p*(1-p)*height:0
}

export function dieFrame(toss:DiceToss, t:number) {
  const rest=landed(toss)
  const remaining=(1-t)**2
  const spin=combine(axisSpin([.27,-1,.36],remaining*toss.turns*Math.PI*2),rest)
  const lift=t<.52?(1-t/.52)*(27+110*t/.52)
    : bounce(t,.52,.74,17)+bounce(t,.74,.88,5)+bounce(t,.88,.96,1.7)
  const floorX=-113+202*(1-(1-t)**2.35)
  const floorY=toss.drift*(1-remaining)
  const height=lift-Math.min(...corners.map(point=>rotate(spin,point)[2]))
  const center=vec(floorX,floorY,height)
  const project=(p:Vec) => {
    const perspective=630/(630-dot(p,camera))
    return [220+p[0]*perspective,167+(.58643*p[1]-.81*p[2])*perspective] as const
  }
  const point=(local:Vec)=>add(center,rotate(spin,local))
  const polygon=(points:Vec[])=>points.map(local=>project(point(local)).join(',')).join(' ')
  const sides=([1,2,3,4,5,6] as const).flatMap(face=>{
    const normal=faceNormals[face]
    const normalWorld=rotate(spin,normal)
    const surface=point(scale(normal,half))
    if (dot(normalWorld,add(scale(camera,630),scale(surface,-1)))<=0) return []
    const u=Math.abs(normal[2])===1?vec(1,0,0):unit(cross(up,normal))
    const v=cross(normal,u)
    const at=(x:number,y:number)=>add(scale(normal,half),add(scale(u,x),scale(v,y)))
    const panel=polygon([at(-half,-half),at(half,-half),at(half,half),at(-half,half)])
    const dots=pips[face].map(([x,y])=>polygon(Array.from({length:14},(_,step)=>{
      const a=Math.PI*2*step/14
      const radius=face===1?5.6:4.35
      return at(14*x+radius*Math.cos(a),14*y+radius*Math.sin(a))
    })))
    const tone=Math.round(206+42*Math.max(0,dot(normalWorld,unit([-.35,-.1,1]))))
    return [{face,panel,dots,tone,depth:dot(surface,camera),top:normalWorld[2]>.999}]
  }).sort((a,b)=>a.depth-b.depth)
  return {sides,shadow:project([floorX,floorY,0]),lift}
}
