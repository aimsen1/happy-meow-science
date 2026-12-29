import type { SubjectId } from '../types/curriculum'
import { mathEssentials } from './mathEssentials'
import { physicsEssentials } from './physicsEssentials'
import { chemistryEssentials } from './chemistryEssentials'

export type Essentials = readonly (readonly [string,string])[]
export const essentials:Record<SubjectId,Partial<Record<string,Essentials>>>={
  math:mathEssentials,physics:physicsEssentials,chemistry:chemistryEssentials,
}
