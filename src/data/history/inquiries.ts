import { chemistryInquiries } from './chemistryInquiries'
import { mathInquiries } from './mathInquiries'
import { physicsInquiries } from './physicsInquiries'
import type { HistoryInquiry } from './inquiryTypes'

export const historyInquiries: Readonly<Partial<Record<string, HistoryInquiry>>> = {
  ...chemistryInquiries, ...physicsInquiries, ...mathInquiries,
}
