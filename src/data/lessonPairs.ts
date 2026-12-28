import type { Chapter, ConceptComparison } from '../types/curriculum'

type Side = [label:string, explanation:string, example:string]
const side = ([label,explanation,example]:Side) => ({label,explanation,example})

export function pair(criterion:string, left:Side, right:Side, question:string, answer:string):ConceptComparison {
  return {title:left[0]+'与'+right[0],criterion,sides:[side(left),side(right)],check:{question,answer}}
}

export function completePairs(chapters:Chapter[], extra:Record<string,ConceptComparison>) {
  for(const chapter of chapters) chapter.sections.forEach((section,i)=>{
    const item=extra[chapter.number+'.'+(i+1)]
    if(item && !section.conceptComparisons) section.conceptComparisons=[item]
  })
}
