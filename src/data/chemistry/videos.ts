import type { LabId } from './labModel'

export interface ExperimentVideo {
  id: string
  title: string
  duration: number
  introduction: string
  source: string
  author: string
  license: 'CC BY 3.0' | 'CC BY 4.0' | 'CC BY-SA 4.0'
  licenseUrl: string
  cues: readonly (readonly [seconds: number, title: string, observation: string])[]
  questions: readonly string[]
  lesson: readonly [number, number]
  lab?: LabId
}

const commons = 'https://commons.wikimedia.org/wiki/File:'
const licenses = 'https://creativecommons.org/licenses/'

export const experimentVideos: readonly ExperimentVideo[] = [
  {
    id:'indicator', title:'紫甘蓝指示剂变色', duration:98,
    introduction:'观察同一杯紫甘蓝提取液怎样随酸碱环境改变颜色。片中为教师演示。',
    source:commons+'Red_Cabbage_Indicator.webm', author:'North Carolina School of Science and Mathematics',
    license:'CC BY 3.0', licenseUrl:licenses+'by/3.0/', lesson:[10,4], lab:'indicator',
    cues:[[12,'观察起点','烧杯内原先呈红色。'],[34,'比较加碱后颜色','看液体怎样从红色变成较深的颜色。'],[60,'再观察加酸','杯中的颜色逐渐向紫红、红色变化。'],[86,'比较末段','末段重新呈鲜红色，回看前面深色画面作比较。']],
    questions:['哪次变化使液体从红色变深？之后它怎样回到红色？','用天然指示剂观察到颜色变化，可以直接读出精确 pH 吗？还需要什么参照？'],
  },
  {
    id:'iron-copper', title:'铁与硫酸铜溶液反应', duration:121,
    introduction:'从蓝色溶液、金属表面和最终颜色三个角度观察置换反应。部分镜头为十倍速。',
    source:commons+'Reaction_of_copper_sulfate_with_iron.webm', author:'Hugo',
    license:'CC BY 4.0', licenseUrl:licenses+'by/4.0/', lesson:[8,2], lab:'metals',
    cues:[[4,'观察蓝色溶液','投入铁之前，先记录液体颜色。'],[17,'铁接触溶液','画面展示丝状铁材料进入溶液。'],[46,'观察反应过程','镜头放大并加速，比较液体颜色和固体表面。'],[104,'观察红棕色固体','注意丝状材料上的红棕色区域。']],
    questions:['镜头中的哪两处变化同时支持发生了反应？','如果把铁换成铜，仍使用硫酸铜溶液，预测会看到什么？到实验台用对照检验。'],
  },
  {
    id:'chromatography', title:'纸层析分离墨水颜色', duration:107,
    introduction:'看不同墨水在纸上留下的色带，比较起点、迁移方向和展开后的颜色。',
    source:commons+'Papierchromatographie_in_der_Schule_(Paper_chromatography_in_School).webm', author:'RolandKrebs',
    license:'CC BY 3.0', licenseUrl:licenses+'by/3.0/', lesson:[9,1],
    cues:[[19,'识别原始墨点','在纸上找到墨点，留意它们应位于初始液面之上。'],[29,'比较同时展开','对比并排装置中先出现的色带。'],[68,'观察展开后色带','画面标明 30 分钟后，比较色带位置。'],[83,'看水作展开剂的结果','留意一处墨点在竖直方向是否出现多条色带。']],
    questions:['外观看起来同色的墨水，展开后的色带一定相同吗？','为什么比较两种墨水时，纸张和展开剂要保持相同？'],
  },
  {
    id:'dissolution', title:'显微镜下的食盐晶体溶解', duration:54,
    introduction:'用显微实拍追踪同一处晶体周围的边界变化。',
    source:commons+'Dissolution_of_sodium_chloride_crystal_under_a_microscope.ogv', author:'Красноштан Василь Ігорович',
    license:'CC BY-SA 4.0', licenseUrl:licenses+'by-sa/4.0/', lesson:[9,1], lab:'solubility',
    cues:[[4,'找到观察区域','从画面中央的大轮廓开始追踪。'],[21,'比较轮廓变化','观察中央区域边界和显眼深色部分怎样变化。'],[36,'观察后段','比较中央轮廓与开头的大小。']],
    questions:['晶体边界从视野中消退后，食盐到了哪里？','显微视频可以显示晶体外形变化。怎样验证水中仍含食盐？'],
  },
  {
    id:'evaporation', title:'水与盐水蒸发后的对照', duration:78,
    introduction:'比较自来水与饱和盐水在台面上蒸发后留下的痕迹。',
    source:commons+'Evaporation_(Salzlake).webm', author:'Rhetos',
    license:'CC BY-SA 4.0', licenseUrl:licenses+'by-sa/4.0/', lesson:[11,3], lab:'filtration',
    cues:[[25,'观察自来水组','关注台面上的第一块液体区域。'],[43,'观察盐水组','找到旁边加入的饱和盐水。'],[68,'比较干燥后的两处','镜头将两处痕迹放在一起比较。'],[74,'观察白色残留','记录白色物质主要出现在原来哪杯液体的位置。']],
    questions:['盐水蒸发后，水和溶解的盐分别去了哪里？','如果两组起始液体一样多，却用不同大小的液面，比较结果时要考虑什么？'],
  },
]
