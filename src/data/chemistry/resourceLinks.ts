export const chemistryRoot = '/subject/chemistry'
export const chemistryResources = [
  ['videos','经典实验视频','观察真实操作、现象和证据'],
  ['lab','虚拟实验台','自由搭配模型试样、操作和变量'],
  ['equations','化学方程式','按反应类型或课内主题查找，配有实验现象和实际用途'],
  ['substances','常见物质','点击图片看实物或组成图，可查化学式、性质和用途'],
  ['periodic','元素周期表','点击 118 个元素看特性与图像'],
  ['equipment','实验仪器','对照仪器外形、用途和操作要点'],
] as const
export type ChemistryResource = typeof chemistryResources[number][0]

export const chemistryResourcePath = (resource: ChemistryResource) => chemistryRoot+'/'+resource
export const chemistryLessonPath = (chapter: number, section=1) =>
  chemistryRoot+'/book/chemistry-9'+(chapter<=7?'a':'b')+'/chapter/ch-'+chapter+'?section=s-'+section
