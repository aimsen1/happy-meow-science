export const subjects = [
  { id: 'math', name: '数学', english: 'MATHEMATICS', grades: '七至九年级', volumes: 6, description: '从数与式到函数与几何', topics: ['数与式', '图形与几何', '函数'] },
  { id: 'physics', name: '物理', english: 'PHYSICS', grades: '八至九年级', volumes: 3, description: '观察现象，探索物理规律', topics: ['力与运动', '光现象', '电路'] },
  { id: 'chemistry', name: '化学', english: 'CHEMISTRY', grades: '九年级', volumes: 2, description: '走进微粒与物质变化的世界', topics: ['物质的构成', '化学变化', '实验探究'] },
] as const
export type SubjectId = typeof subjects[number]['id']

export const subjectExamples: Record<SubjectId, string> = {
  math: '直角三角形的两条直角边分别为 $a$、$b$，斜边为 $c$，则 $a^2+b^2=c^2$。',
  physics: '导体两端的电压为 $U$、电阻为 $R$ 时，通过导体的电流为 $I=U/R$。',
  chemistry: String.raw`二氧化锰催化过氧化氢分解，释放氧气：$\ce{2H2O2 ->[MnO2] 2H2O + O2 ^}$。`,
}
