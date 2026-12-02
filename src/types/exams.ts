import type { SubjectId } from './curriculum'

export const examYears = [2026, 2025, 2024] as const
export type ExamYear = typeof examYears[number]

export const examProvinces = {
  beijing:'北京', tianjin:'天津', hebei:'河北', shanxi:'山西', neimenggu:'内蒙古',
  liaoning:'辽宁', jilin:'吉林', heilongjiang:'黑龙江', shanghai:'上海', jiangsu:'江苏',
  zhejiang:'浙江', anhui:'安徽', fujian:'福建', jiangxi:'江西', shandong:'山东',
  henan:'河南', hubei:'湖北', hunan:'湖南', guangdong:'广东', guangxi:'广西',
  hainan:'海南', chongqing:'重庆', sichuan:'四川', guizhou:'贵州', yunnan:'云南',
  xizang:'西藏', shaanxi:'陕西', gansu:'甘肃', qinghai:'青海', ningxia:'宁夏', xinjiang:'新疆',
} as const
export type ExamProvince = keyof typeof examProvinces

export type ExamPdf = {
  remote: string
  local?: string
  pages: number
  bytes: number
  embed: boolean
  cors?: boolean
  downloadOnly?: boolean
}

export interface ExamRecord {
  id: string
  title: string
  year: ExamYear
  province: ExamProvince
  scope: string
  source: { label:string; url:string; official:boolean }
}

export interface ExamPaper extends ExamRecord {
  edition: '单科卷' | '多科合订' | '理科综合'
  parts: readonly { subject: SubjectId; page: number; answerPage?: number }[]
  pdf: ExamPdf
  answers?: ExamPdf
  note?: string
}

export interface ExamSourcePaper extends ExamRecord {
  subject: SubjectId
  format: '网页与 Word 原卷' | '原站图文试题'
}
