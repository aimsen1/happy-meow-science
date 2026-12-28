export const historySubjects = ['chemistry', 'physics', 'math'] as const
export type HistorySubject = typeof historySubjects[number]
export type HistoryTopic = 'materials' | 'matter' | 'methods' | 'life' | 'motion' | 'light' | 'energy' | 'electricity' | 'proof' | 'measure' | 'pattern'

export const historyTopics: Record<HistoryTopic, string> = {
  proof:'几何证明',measure:'测量与估算',pattern:'数与规律',
  materials: '材料与技术', matter: '物质与微粒', methods: '实验与测量', life: '化学与健康',
  motion: '运动与力', light: '光与观测', energy: '热与能量', electricity: '电与磁',
}

export interface HistoryEvent {
  id: string
  era: string
  date: string
  title: string
  topic: HistoryTopic
  question: string
  story: readonly [context: string, evidence: string, significance: string]
  photo: readonly [description: string, observation: string]
  check: readonly [question: string, answer: string]
  lesson: readonly [bookId: string, chapter: number, section: number]
  source: readonly [label: string, url: string]
  animation?: string
  labCue?: string
  extraLab?: readonly [id: keyof typeof import('../animationTopics').animationTopics, cue: string]
  related?: readonly [subject: HistorySubject, eventId: string]
}

export interface HistoryCollection {
  title: string
  intro: string
  eras: Record<string, { title: string; summary: string }>
  events: readonly HistoryEvent[]
}
