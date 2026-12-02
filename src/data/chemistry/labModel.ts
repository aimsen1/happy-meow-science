export const labs = {
  indicator:{ title:'指示剂比色', description:'挑选试样，滴加指示剂，再观察稀释造成的变化。', lesson:[10,4], video:'indicator' },
  solubility:{ title:'溶解与结晶', description:'改变溶质、水量与温度，比较已溶、未溶和降温析出的量。', lesson:[9,2], video:'dissolution' },
  filtration:{ title:'过滤与蒸发', description:'装好漏斗和滤纸，分离沙与盐水，再比较蒸发前后的物质去向。', lesson:[11,3], video:'evaporation' },
  metals:{ title:'金属置换', description:'更换金属与液体，推进反应，观察析出与对照组。', lesson:[8,2], video:'iron-copper' },
} as const
export type LabId = keyof typeof labs

export const samples = {
  vinegar:{ title:'食醋模型', pH:3 }, lemon:{ title:'柠檬汁模型', pH:2 },
  water:{ title:'中性水模型', pH:7 }, bicarbonate:{ title:'小苏打水模型', pH:8 },
} as const
export type Sample = keyof typeof samples
export type Solute = 'salt'|'sugar'
export type Metal = 'iron'|'zinc'|'copper'
export type Medium = 'water'|'copper-sulfate'
export const metalNames: Record<Metal,string> = {iron:'铁片',zinc:'锌片',copper:'铜片'}
export const mediumNames: Record<Medium,string> = {water:'水', 'copper-sulfate':'硫酸铜溶液'}
export const soluteNames: Record<Solute,string> = {salt:'食盐',sugar:'蔗糖'}

export function indicatorResult(sample: Sample, water: number) {
  const initial=samples[sample].pH
  const change=Math.log10((20+water)/20)
  const pH=initial<7?Math.min(7,initial+change):Math.max(7,initial-change)
  if(pH<3.5) return {pH,kind:'酸性',color:'#ae466a',swatch:'玫红'}
  if(pH<6.5) return {pH,kind:'酸性',color:'#8c508b',swatch:'紫红'}
  if(initial===7) return {pH,kind:'中性',color:'#635898',swatch:'紫色'}
  return {pH,kind:initial<7?'酸性':'碱性',color:pH<7.55?'#655b92':'#457b99',swatch:pH<7.55?'接近紫色':'蓝紫色'}
}

export const temperatures = [20,40,60,80] as const
export type Temperature = typeof temperatures[number]
const capacity: Record<Solute,Record<Temperature,number>> = {
  salt:{20:36,40:37,60:37,80:38},
  sugar:{20:200,40:240,60:290,80:360},
}
export function solutionResult(solute: Solute, water: number, added: number, temperature: Temperature) {
  const max=water*capacity[solute][temperature]/100
  const dissolved=Math.min(max,added)
  return {max,dissolved,solid:added-dissolved,fraction:water+dissolved>0?dissolved/(water+dissolved)*100:0, saturated:water>0&&added>=max}
}

export interface FilterBench {
  water:number; salt:number; sand:number; funnel:boolean; paper:boolean; filtered:boolean; evaporated:number
}
export const freshFilter = (): FilterBench => ({water:80,salt:12,sand:8,funnel:false,paper:false,filtered:false,evaporated:0})
export type FilterAction = {type:'funnel'|'paper'|'pour'} | {type:'evaporate'; amount:number}
export function filterStep(bench: FilterBench, action: FilterAction): { bench:FilterBench; note:string } {
  const unchanged=(note:string)=>({bench,note})
  switch(action.type) {
    case 'funnel': return bench.funnel?unchanged('漏斗已经就位。'):{bench:{...bench,funnel:true},note:'已把漏斗固定在接收杯上方。'}
    case 'paper': return !bench.funnel?unchanged('先安放漏斗，滤纸需要贴合漏斗。')
      : bench.paper?unchanged('滤纸已铺好。'):{bench:{...bench,paper:true},note:'滤纸贴合装置，可以倒入混合物。'}
    case 'pour': return bench.filtered?unchanged('已完成过滤，可继续研究滤液。')
      : !bench.funnel||!bench.paper?unchanged('请先安放漏斗并铺滤纸，直接倒入不会得到需要的分离。')
        : {bench:{...bench,filtered:true},note:'沙留在滤纸上，水和已溶食盐流入接收杯。'}
    case 'evaporate': {
      if(!bench.filtered) return unchanged('先过滤，之后再研究接收杯中的滤液。')
      const next=Math.min(bench.water,bench.evaporated+Math.max(0,action.amount))
      if(next===bench.evaporated) return unchanged('没有更多的水从这个模型杯中蒸发。')
      return {bench:{...bench,evaporated:next},note:'水量减少；食盐仍留在接收杯，达到饱和后有盐析出。'}
    }
  }
}

export function metalResult(metal: Metal, medium: Medium, pieces: number, ions: number, progress: number) {
  const reaction=metal!=='copper'&&medium==='copper-sulfate'
  const converted=reaction?Math.min(pieces,ions,progress):0
  return {reaction,converted,pieces:pieces-converted,ions:medium==='water'?0:ions-converted,
    ion:metal==='iron'?'亚铁离子':metal==='zinc'?'锌离子':'铜离子'}
}
