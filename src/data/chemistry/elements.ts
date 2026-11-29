export const elements = [
  ['H','氢'],['He','氦'],['Li','锂'],['Be','铍'],['B','硼'],['C','碳'],['N','氮'],['O','氧'],['F','氟'],['Ne','氖'],
  ['Na','钠'],['Mg','镁'],['Al','铝'],['Si','硅'],['P','磷'],['S','硫'],['Cl','氯'],['Ar','氩'],['K','钾'],['Ca','钙'],
] as const
// Ground-state shell populations for the first twenty neutral elements and Na⁺ / Cl⁻.
export function shells(count:number){
  const result:number[]=[]
  for(const capacity of [2,8,8,2]){
    if(!count) break
    result.push(Math.min(count,capacity))
    count-=result[result.length-1]
  }
  return result
}
