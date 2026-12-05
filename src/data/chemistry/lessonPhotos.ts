import type { Chapter } from '../../types/curriculum'
import { chemistryGallery } from './gallery'

type PhotoId = keyof typeof chemistryGallery

// Curated real-world substance & lab photos mounted per chemistry lesson (42 sections across 12 units).
const photoMap: Record<string, Record<string, PhotoId>> = {
  'ch-1': { 's-1': 'water', 's-2': 'bread', 's-3': 'peroxide' },
  'ch-2': { 's-1': 'nitrogen', 's-2': 'sulfur', 's-3': 'potassium-permanganate', 's-4': 'manganese-oxide' },
  'ch-3': { 's-1': 'sucrose', 's-2': 'sodium-chloride', 's-3': 'copper-sulfate' },
  'ch-4': { 's-1': 'lake', 's-2': 'charcoal', 's-3': 'water', 's-4': 'magnesium-oxide' },
  'ch-5': { 's-1': 'copper-oxide', 's-2': 'magnesium-oxide', 's-3': 'calcium-carbonate' },
  'ch-6': { 's-1': 'diamond', 's-2': 'calcium-carbonate', 's-3': 'carbon-dioxide', 's-4': 'calcium-hydroxide' },
  'ch-7': { 's-1': 'phosphorus', 's-2': 'camera-stove', 's-3': 'ethanol' },
  'ch-8': { 's-1': 'pan', 's-2': 'copper-chloride', 's-3': 'chain', 's-4': 'magnetite' },
  'ch-9': { 's-1': 'sucrose', 's-2': 'potassium-nitrate', 's-3': 'sodium-chloride', 's-4': 'copper-sulfate' },
  'ch-10': { 's-1': 'hydrochloric', 's-2': 'sodium-hydroxide', 's-3': 'citric-acid', 's-4': 'acetic' },
  'ch-11': { 's-1': 'sodium-carbonate', 's-2': 'ammonium-chloride', 's-3': 'scale' },
  'ch-12': { 's-1': 'milk', 's-2': 'sodium-label', 's-3': 'bottle' },
}

export function addChemistryLessonPhotos(chapters: Chapter[]) {
  for (const chapter of chapters) {
    for (const section of chapter.sections) {
      const id = photoMap[chapter.id]?.[section.id]
      if (!id) throw new Error('缺少化学课时实拍图：' + chapter.title + ' / ' + section.title)
      section.photo = chemistryGallery[id]
    }
  }
}
