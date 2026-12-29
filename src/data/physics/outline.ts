import { addLessons, chapter, sectionContent } from '../outline'
import { lensLessons } from './lenses'
import { ohmLessons } from './ohm'
import { ohmExercises } from './exercises'
import { addVolumeLessons } from '../subjectLessons'
import { addLessonMaps } from '../lessonMaps'
import { maps as motionMaps } from './map8a'
import { maps as mechanicsMaps } from './map8b'
import { maps as energyMaps } from './map9'
import { lessons as motion } from './grade8a'
import { lessons as optics } from './grade8aOptics'
import { lessons as mechanics } from './grade8b'
import { lessons as machines } from './grade8bMachines'
import { lessons as heat } from './grade9Heat'
import { lessons as electricity } from './grade9Electric'
import { lessons as magnetism } from './grade9Magnetism'
import { lessons as energy } from './grade9Energy'
import { applyPhysicsGuide } from './guide'
import { guide as basicGuide } from './guideBasic'
import { guide as opticsGuide } from './guideOptics'
import { guide as mechanicsGuide } from './guideMechanics'
import { guide as thermalGuide } from './guideThermal'
import { guide as electricGuide } from './guideElectric'
import { guide as modernGuide } from './guideModern'
import { addVisualPractice } from './visualPractice'
import { visual as visual8a } from './visual8a'
import { visual as visual8b } from './visual8b'
import { visual as visual9Foundations } from './visual9Foundations'
import { visual as visual9Applications } from './visual9Applications'
import { addPhysicsInquiry } from './inquiry'
import { addPhysicsReview } from './reviewLessons'

export const physics8a = [
  chapter(1, '机械运动', ['长度和时间的测量', '运动的描述', '运动的快慢', '测量平均速度']),
  chapter(2, '声现象', ['声音的产生与传播', '声音的特性', '声的利用', '噪声的危害和控制']),
  chapter(3, '物态变化', ['温度', '熔化和凝固', '汽化和液化', '升华和凝华']),
  chapter(4, '光现象', ['光的直线传播', '光的反射', '平面镜成像', '光的折射', '光的色散']),
  chapter(5, '透镜及其应用', ['透镜', '生活中的透镜', '凸透镜成像的规律', '眼睛和眼镜', '显微镜和望远镜']),
  chapter(6, '质量与密度', ['质量', '密度', '测量物质的密度', '密度与社会生活']),
]
export const physics8b = [
  chapter(7, '力', ['力', '弹力', '重力']),
  chapter(8, '运动和力', ['牛顿第一定律', '二力平衡', '摩擦力']),
  chapter(9, '压强', ['压强', '液体的压强', '大气压强', '流体压强与流速的关系']),
  chapter(10, '浮力', ['浮力', '阿基米德原理', '物体的浮沉条件及应用']),
  chapter(11, '功和机械能', ['功', '功率', '动能和势能', '机械能及其转化']),
  chapter(12, '简单机械', ['杠杆', '滑轮', '机械效率']),
]
export const physics9 = [
  chapter(13, '内能', ['分子热运动', '内能', '比热容']),
  chapter(14, '内能的利用', ['热机', '热机的效率', '能量的转化和守恒']),
  chapter(15, '电流和电路', ['两种电荷', '电流和电路', '串联和并联', '电流的测量', '串、并联电路中电流的规律']),
  chapter(16, '电压 电阻', ['电压', '串、并联电路中电压的规律', '电阻', '变阻器']),
  chapter(17, '欧姆定律', ['电流与电压和电阻的关系', '欧姆定律', '电阻的测量', '欧姆定律在串、并联电路中的应用']),
  chapter(18, '电功率', ['电能 电功', '电功率', '测量小灯泡的电功率', '焦耳定律']),
  chapter(19, '生活用电', ['家庭电路', '家庭电路中电流过大的原因', '安全用电']),
  chapter(20, '电与磁', ['磁现象 磁场', '电生磁', '电磁铁 电磁继电器', '电动机', '磁生电']),
  chapter(21, '信息的传递', ['现代顺风耳——电话', '电磁波的海洋', '广播、电视和移动通信', '越来越宽的信息之路']),
  chapter(22, '能源与可持续发展', ['能源', '核能', '太阳能', '能源与可持续发展']),
]

sectionContent(physics8a[4].sections[2], '物距与焦距', '物体到凸透镜光心的距离称为物距。物距大于焦距时，可以在光屏上接到实像。', '认为虚像能用光屏承接', '区分实际光线的交点和反向延长线的交点。', '放大镜观察近处文字时，看到正立、放大的虚像。')
sectionContent(physics8b[2].sections[0], '受力面积', '压力的作用效果与压力大小和受力面积都有关。', '把整个底面积当成受力面积', '找两物体实际接触、传递压力的部分。', '同一块砖平放比竖放时受力面积大，对地面的压强小。')
sectionContent(physics9[4].sections[1], '欧姆定律', '电流、电压和电阻应对应同一段导体、同一时刻。', '用总电压除以局部电阻', '先在电路图上标出所研究的那段导体。', '电阻为 10 Ω 的导体两端电压是 3 V，通过它的电流为 0.3 A。')
physics8a[4].sections[2].animationIds.push('lens')
addLessons(physics8a[4], lensLessons)
addLessons(physics9[4], ohmLessons)
physics9[4].sections[1].animationIds.push('circuit')

physics9[4].sections[1].exercises.push(...ohmExercises)
physics9[4].sections[1].examPoints.push({ title: '串联电路的电压分配', frequency: 4, method: '先用总电压与总电阻求电流，再乘所求元件的电阻。' })
physics9[4].sections[1].knowledge[0].tip = '先圈出研究对象，让电压、电流、电阻对应同一段电路。'

addVolumeLessons('physics', physics8a, { ...motion, ...optics })
addVolumeLessons('physics', physics8b, { ...mechanics, ...machines })
addVolumeLessons('physics', physics9, { ...heat, ...electricity, ...magnetism, ...energy })
applyPhysicsGuide([...physics8a,...physics8b,...physics9], {
  ...basicGuide,...opticsGuide,...mechanicsGuide,...thermalGuide,...electricGuide,...modernGuide,
})
addLessonMaps('physics', [...physics8a,...physics8b,...physics9], {...motionMaps,...mechanicsMaps,...energyMaps})
addVisualPractice([...physics8a,...physics8b,...physics9], {
  ...visual8a,...visual8b,...visual9Foundations,...visual9Applications,
})
addPhysicsInquiry([...physics8a,...physics8b,...physics9])
addPhysicsReview([...physics8a,...physics8b,...physics9])

for (const section of physics8a[0].sections.slice(1)) section.animationIds.push('motion-lab')
physics8a[1].sections[1].animationIds.push('sound-lab')
for (const i of [0,1,3]) physics8a[4].sections[i].animationIds.push('lens')
for (const section of physics8b[3].sections) section.animationIds.push('buoyancy-lab')
physics8b[5].sections[0].animationIds.push('lever-lab')
physics8a[2].sections[1].animationIds.push('melting-lab')
physics8a[5].sections[2].animationIds.push('density-lab')
physics8b[2].sections[1].animationIds.push('pressure-lab')
for (const [chapterIndex, sectionIndex] of [[2,2],[2,4],[3,1],[3,3],[4,3]]) {
  physics9[chapterIndex].sections[sectionIndex].animationIds.push('circuit')
}
for (const [chapterIndex, sectionIndex] of [[3,1],[3,3],[4,0],[4,2]]) {
  physics8a[chapterIndex].sections[sectionIndex].animationIds.push('optics-workbench')
}
for (const [chapterIndex, sectionIndex] of [[2,1],[2,2],[2,3],[2,4],[3,0],[3,3],[4,1],[4,3]]) {
  physics9[chapterIndex].sections[sectionIndex].animationIds.push('circuit-workbench')
}

const measurements: Record<string,string> = {
  '2.1': 'echo-lab',
  '2.3': 'echo-lab',
  '4.1': 'pinhole-lab',
  '7.2': 'spring-lab',
  '7.3': 'spring-lab',
  '8.2': 'friction-lab',
  '8.3': 'friction-lab',
  '11.1': 'pulley-lab',
  '12.2': 'pulley-lab',
  '12.3': 'pulley-lab',
  '13.2': 'calorimetry-lab',
  '13.3': 'calorimetry-lab',
  '18.1': 'joule-lab',
  '18.4': 'joule-lab',
  '20.1': 'compass-lab',
  '20.2': 'compass-lab',
}
for (const chapter of [...physics8a,...physics8b,...physics9]) {
  chapter.sections.forEach((section,index)=>{
    const id=measurements[chapter.number+'.'+(index+1)]
    if(id) section.animationIds.push(id)
  })
}
physics9[7].sections[4].animationIds.push('induction-lab')

physics8a[0].sections[3].animationIds.push('incline-timing')

physics8a[3].sections[0].animationIds.push('light-delay')
physics8a[0].sections[2].animationIds.push('light-delay')
