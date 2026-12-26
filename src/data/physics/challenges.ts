import type { AnimationId } from '../../components/animations/registry'

export interface Challenge {
  title:string
  question:string
  options:[string,string]
  correct:number
  task:string
  reason:string
}
export const challenges: Partial<Record<AnimationId,Challenge>> = {
  'echo-lab': {
    title:'山谷能把喊声藏多久？', question:'同一山壁前，声速越大，回声回来得越晚吗？',
    options:['更晚','更早'], correct:1,
    task:'站在距山壁 85 m 处，依次选择 320 和 340 m/s，记录两次往返时间。',
    reason:'两次都要走 170 m。声速为 340 m/s 时只用 0.5 s。若从回声反推距离，别忘了除以二。',
  },
  'pinhole-lab': {
    title:'树荫下的太阳邮票', question:'保持物距，把暗箱拉长一倍，像高怎样变？',
    options:['变成两倍','减为一半'], correct:0,
    task:'将物距设为 40 cm，屏距由 20 cm 调到 40 cm，沿红线找箭头尖端。',
    reason:'上下颠倒来自光线交叉。屏距加倍，同一束光在屏上铺开的高度也加倍。真实树叶缝还会影响清晰程度。',
  },
  'spring-lab': {
    title:'行李秤换一根弹簧', question:'同样拉力，换更硬的弹簧会怎样？',
    options:['伸得更长','伸得更短'], correct:1,
    task:'保持 4 N，把劲度系数从 50 调到 100 N/m。比较尺上总长与伸长量。',
    reason:'伸长量从 8 cm 减至 4 cm，总长从 16 cm 减至 12 cm。减半的是伸长量。',
  },
  'friction-lab': {
    title:'把书摞起来拉', question:'水平桌面上把相同的两本书叠放，匀速拉动整摞，读数怎么变？',
    options:['约加倍','基本不变'], correct:0,
    task:'保持动摩擦因数 0.3，压力从 6 N 增至 12 N，比较拉力。',
    reason:'接触面积虽然没变，但压力加倍，滑动摩擦力约从 1.8 N 增到 3.6 N。若加速拉动，拉力就不能直接代表摩擦力。',
  },
  'pulley-lab': {
    title:'提升空篮更划算吗？', question:'动滑轮不变且有重量，多装货后效率怎样变？',
    options:['降低','提高'], correct:1,
    task:'轮重固定为 10 N，分别提升 10 N 和 40 N 的货物。对照拉力和效率。',
    reason:'额外功都为 10 J，有用功却增加，效率从 50% 升到 80%。拉力也增大，效率高不等于拉得轻松。',
  },
  'calorimetry-lab': {
    title:'海边的沙和水谁更烫？', question:'同质量、同吸热量，比热容越大升温越快吗？',
    options:['升温较少','升温较多'], correct:0,
    task:'设质量 0.5 kg，对比比热容 1000 和 4200 两种假想样品。',
    reason:'温升分别为 16.8 ℃ 和 4 ℃。海水升温还受流动、蒸发等影响，模型只隔离比热容这一个因素。',
  },
  'joule-lab': {
    title:'相同时间，电流翻倍', question:'固定电阻，电流从 1 A 到 2 A，产热量变成几倍？',
    options:['两倍','四倍'], correct:1,
    task:'把时间保持在 20 s，记录两组，再把 2 A 时的通电时间缩为 5 s。',
    reason:'发热量依次为 200、800、200 J。电流平方的四倍效应可以由时间缩短到四分之一抵消。',
  },
  'compass-lab': {
    title:'指北针为什么偏航？', question:'线针距离不变，电流从正值变为大小相同的负值，红端会怎样？',
    options:['换到另一侧','转过整整半圈'], correct:0,
    task:'固定间距 2 cm，按 2 A、0 A、－2 A 比较。再固定 2 A，把导线移远。',
    reason:'三次偏角依次为－45°、0°、45°。导线磁场反向，地磁场仍向北，所以合磁场没有翻转半圈。',
  },
  'motion-lab': {
    title:'红灯前的平均速度', question:'两段都以 5 m/s 行驶，中途停两秒，全程平均速度是多少？',
    options:['5 m/s','4 m/s'], correct:1,
    task:'前后速度都设为 5 m/s，播放至终点，读出水平线段占用的时间。',
    reason:'行驶 8 s 走过 40 m，连停车共用 10 s。水平线段表示路程不增加，时间仍在走。',
  },
  'sound-lab': {
    title:'给琴弦加点力', question:'波形变高、相同时间内波峰数不变，音调怎样变？',
    options:['不变','变高'], correct:0,
    task:'先固定 300 Hz，把相对振幅从 1 调到 2，再固定振幅把频率升到 600 Hz。',
    reason:'第一步只改变振幅，第二步才让相同时间内的振动次数翻倍。看音调要横着数周期。',
  },
  'buoyancy-lab': {
    title:'潜水艇越深越浮吗？', question:'刚性密闭舱在均匀水中完全浸没后继续下移，浮力会增加吗？',
    options:['会','不会'], correct:1,
    task:'保持两种密度不变，比较浸入深度为块高 100% 与 130% 时的读数。',
    reason:'上下表面的水压同时增大，压力差不变。排开的液体体积已达到整个物块的体积。',
  },
  'lever-lab': {
    title:'跷跷板的轻重挑战', question:'左侧不动，右侧力臂由 2 格变成 4 格，要保持平衡，右边的力怎样改？',
    options:['减半','加倍'], correct:0,
    task:'左侧阻力臂选 2 格，右侧先选 2 格再选 4 格，分别调到平衡。',
    reason:'同一转动效果要求力与力臂的乘积不变。人在跷跷板上移动也改变了力臂。',
  },
  'density-lab': {
    title:'石头换一杯水称量', question:'先后用不同起始水量测同一石块，排水体积会变吗？',
    options:['会','不会'], correct:1,
    task:'选择同一固体，起始水量分别设 25 和 45 mL，分别完成排水测量。',
    reason:'两次最终液面不同，要比较的都是末读数减初读数。物块完全浸没且无气泡时应得到相同差值。',
  },
  'pressure-lab': {
    title:'潜水面镜朝哪边压力小？', question:'同一位置，把探头转向侧面，静水压强会减小吗？',
    options:['不会','会'], correct:0,
    task:'固定液体和深度 15 cm，逐次切换探头朝向，再保持朝向把深度减为 5 cm。',
    reason:'同一点各方向压强相等，减小深度才会改变读数。比较朝向时不要同时上下移动。',
  },
  'melting-lab': {
    title:'给冰加热，温度计却停了', question:'在晶体熔化的平台段提高加热功率，最直接的变化是什么？',
    options:['熔点升高','平台时间缩短'], correct:1,
    task:'选择晶体，用 60 W 和 120 W 各运行一次，分别看平台高度与宽度。',
    reason:'同种同量晶体在相同气压下熔点不变，熔化需要的能量一定。供热更快，平台更短。',
  },
  'lens': {
    title:'投影仪怎样放大画面？', question:'焦距 10 cm，物距从 30 cm 减到 15 cm，清晰实像怎样变？',
    options:['变大','变小'], correct:0,
    task:'保持焦距先后设物距 30、20、15 cm。观察像距和箭头高。',
    reason:'三个位置的像依次缩小、等大、放大。画面变大时需要把光屏向远处移。',
  },
  'optics-workbench': {
    title:'镜子转一点，光点跑多远？', question:'固定入射光方向，镜面转 5°，反射光方向通常转多少？',
    options:['5°','10°'], correct:1,
    task:'在反射模式观察入射角和反射角的关系。再画两条相差 5° 的法线，对同一入射光分别作图。',
    reason:'法线先转 5°，反射方向相对法线又改变 5°。注意台上调入射角与实际转镜是两种操作。',
  },
  'circuit': {
    title:'灯泡旁边再接一条路', question:'恒压电源下灯泡与变阻器并联，调大变阻器，灯端电压怎样变？',
    options:['不变','变小'], correct:0,
    task:'选并联，电源固定 6 V，比较变阻器为 10 Ω 和 20 Ω 时灯端电压与干路电流。',
    reason:'两支路接在同一对节点间，灯端电压相同。另一支路电流减小使干路电流减小。',
  },
  'circuit-workbench': {
    title:'灯不亮，电压还在吗？', question:'简单串联回路的开关断开，开关两端还有电压吗？',
    options:['一定为零','可以有电压'], correct:1,
    task:'载入串联示例，用虚拟电压表跨接开关，比较断开和闭合状态下的端电压。',
    reason:'断开时电流近似为零，用电器上几乎没有压降，开关两端可接近电源电压。闭合后理想开关两端电压为零。',
  },
}
