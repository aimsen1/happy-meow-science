// 依次取前左、前右、后左、后右的高度，每个位置从地面连续堆叠。
export function views(h:number[]){
  return {front:[Math.max(h[0],h[2]),Math.max(h[1],h[3])],side:[Math.max(h[2],h[3]),Math.max(h[0],h[1])],total:h.reduce((a,b)=>a+b,0)}
}

export function projectionKey(h:number[],includeTop:boolean){
  const {front,side}=views(h)
  const occupied=includeTop?h.map(n=>Number(n>0)):[]
  return [...front,...side,...occupied].join(',')
}

const arrangements=Array.from({length:256},(_,i)=>
  [0,1,2,3].map(shift=>Math.floor(i/4**shift)%4)
).sort((a,b)=>views(a).total-views(b).total)

export function matchingStacks(h:number[],includeTop:boolean){
  const key=projectionKey(h,includeTop)
  return arrangements.filter(option=>projectionKey(option,includeTop)===key)
}
