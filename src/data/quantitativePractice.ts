import type { PracticeQuestion, PracticeSets } from './practiceSets'
import type { Difficulty, SubjectId } from '../types/curriculum'

type Question = Extract<PracticeQuestion,{answer:string}>
const unit = (n: number, suffix: string) => Number(n.toFixed(3)) + ' ' + suffix
const latex = (formula: string) => '$' + formula + '$'
const points = (x: number,y: number) => '('+x+', '+y+')'
function problem(difficulty: Difficulty, prompt: string, answer: string, ...steps: string[]): Question {
  return { difficulty, prompt, answer, steps }
}

export const quantitativePractice: Record<SubjectId,PracticeSets> = {
  math: {
    3: [[4, [
      [6,4,38], [8,6,51], [9,3,63], [12,7,44],
    ].map(([regular,discount,total]) => {
      const n = (total-discount*7)/(regular-discount)
      return problem('medium', '买 7 张展览票。原价票 '+regular+' 元，优惠票 '+discount+' 元，共付 '+total+' 元。请判断数据能否成立并说明。',
        Number.isInteger(n)&&n>=0&&n<=7 ? '有 '+n+' 张原价票。' : '所给总价与票价、数量不能同时成立。',
        '设原价票为 '+latex('x')+' 张，优惠票为 '+latex('7-x')+' 张，列 '+latex(regular+'x+'+discount+'(7-x)='+total)+'。',
        '解得 '+latex('x='+n)+'，票数必须为 0 到 7 的整数。')
    })]],
    9: [[3, [
      [38,6,8,6], [62,14,7,5], [44,9,4,8], [59,7,9,8],
    ].map(([budget,fixed,unitCost,min]) => {
      const max = Math.floor((budget-fixed)/unitCost)
      return problem('medium', '一单配送固定费 '+fixed+' 元，每箱 '+unitCost+' 元，预算 '+budget+' 元。要求至少运 '+min+' 箱。列出所有可运箱数。',
        max<min ? '没有满足条件的整数箱数。' : '可运 '+Array.from({length:max-min+1},(_,i)=>min+i).join('、')+' 箱。',
        '若运 '+latex('x')+' 箱，须 '+latex(fixed+'+'+unitCost+'x\\le'+budget)+'，且 '+latex('x\\ge'+min)+'。',
        '费用限制给出 '+latex('x\\le'+(budget-fixed)+'/'+unitCost)+'，再与下限一起取整数。')
    })]],
    17: [[1, [
      [5,12,13], [9,12,15], [8,15,17], [20,21,29], [7,24,25],
    ].map(([short,long,hyp]) => problem('medium', '施工图有一个矩形框，长 '+long+' m、宽 '+short+' m。拉一条斜线撑住两对角，准备 '+(hyp-1)+' m 长的一整根材料是否足够？',
      '不够，理想对角线长 '+hyp+' m。','长、宽在角点相互垂直，对角线对应斜边。',
      latex('d^2='+long+'^2+'+short+'^2='+hyp*hyp)+'，正根为 '+hyp+' m，再和准备长度比较。'))]],
    19: [[2, [
      [2,4,3], [3,12,4], [5,7,2], [4,10,5], [7,6,3],
    ].map(([rate,start,hours]) => problem('medium', '蓄水装置以 '+rate+' L/min 恒定注水，已有 '+start+' L。写出 '+hours+' 分钟内的函数和末时刻水量。',
      latex('y='+rate+'t+'+start+'\\quad(0\\le t\\le'+hours+')')+'；末量 '+(start+rate*hours)+' L。',
      '已有水量是截距，增加量等于流量乘时间。','将 '+latex('t='+hours)+' 代入；离开题给区间时需知道装置能否继续。'))]],
    22: [[2, [
      [-3,1,2], [-2,4,-1], [1,5,-2], [-5,-1,3], [2,8,1], [-4,6,-1],
    ].map(([left,right,k]) => problem('hard', '抛物线 '+latex('y='+k+'(x-'+(left<0?'('+left+')':left)+')(x-'+(right<0?'('+right+')':right)+')')+' 与 x 轴相交两次。求两交点、对称轴及两根之间函数值的符号。',
      '两交点为 '+points(left,0)+'、'+points(right,0)+'，对称轴为 '+latex('x='+((left+right)/2))+'，两根之间恒'+(k>0?'负':'正')+'。',
      '令 '+latex('y=0')+'，两个因子分别取零；对称轴横坐标为两个根的平均。',
      '两根之间一个因子正、一个负，乘积为负，再根据前面的系数判定。'))]],
    25: [[2, [
      [3,2], [4,3], [5,2], [2,4], [4,4], [3,5],
    ].map(([red,blue]) => problem('hard', '盒里有 '+red+' 张红卡和 '+blue+' 张蓝卡，等可能连续抽两张且不放回。求恰好一红一蓝的概率。',
      latex('\\dfrac{'+2*red*blue+'}{'+(red+blue)*(red+blue-1)+'}')+'。',
      '区分红后蓝与蓝后红，两个分支互斥，每种颜色顺序对应 '+red*blue+' 种有序抽法。',
      '有序抽法共 '+(red+blue)*(red+blue-1)+' 种；把两项有利结果相加再除以总数。'))]],
  },
  physics: {
    1: [[3, [
      [200,4,300,6,20], [180,3,140,7,10], [144,6,108,9,21], [120,5,60,4,9], [200,8,80,4,12],
    ].map(([a,v,b,w,stop])=>problem('hard', '运动员先以 '+v+' m/s 跑 '+a+' m，再休息 '+stop+' s，最后以 '+w+' m/s 跑 '+b+' m。求全程平均速度。',
      unit((a+b)/(a/v+b/w+stop),'m/s')+'（取近似值）。',
      '两段用时由路程除速度，分别为 '+unit(a/v,'s')+' 与 '+unit(b/w,'s')+'。',
      '全程平均速度用总路程 '+(a+b)+' m 除以总时间 '+unit(a/v+b/w+stop,'s')+'，包括休息。'))]],
    6: [[3, [
      [24,44,156], [30,66,97.2], [45,70,197.5], [36,58,59.4], [31,47,43.2],
    ].map(([start,end,mass])=>problem('medium', '量筒原读 '+start+' mL，悬挂着不吸水的合金模型全部浸没、且不接触容器后读 '+end+' mL。模型质量 '+mass+' g。求其平均密度。',
      unit(mass/(end-start),'g/cm³')+'。',
      '物体体积为截断读数差 '+(end-start)+' cm³。',
      '以物体质量除物体完整体积，不使用量筒内总水量。'))]],
    9: [[2, [
      [1000,0.8,0.2], [800,0.5,0.1], [1200,0.3,0.12], [900,0.7,0.2], [1100,0.8,0.4],
    ].map(([density,depth,rise])=>problem('medium','液体密度 '+density+' kg/m³，探头在液面下 '+depth+' m。升高 '+rise+' m 且仍在液内。用 $g=10\\,\\mathrm{N/kg}$ 求液体压强减少值与新压强。',
      '减少 '+unit(density*10*rise,'Pa')+'，新压强约 '+unit(density*10*(depth-rise),'Pa')+'。',
      '上升的高度等于液面下深度的减小量，液体密度不变。',
      latex('\\Delta p=\\rho g\\Delta h')+'，新压强用剩余深度乘同样的 '+latex('\\rho g')+'。'))]],
    10: [[3, [
      [400,0.4,0.8], [600,0.6,1.2], [500,0.75,1.1], [800,0.7,1.4], [300,0.6,1.0], [650,0.5,1.3],
    ].map(([volume,object,liquid])=>problem('hard','一均匀物块体积 '+volume+' cm³，密度 '+object+' g/cm³，漂浮于密度 '+liquid+' g/cm³ 的液体。求露出液面的体积。',
      unit(volume*(1-object/liquid),'cm³')+'（取近似值）。',
      '漂浮时浮力等于重力：'+latex('\\rho_\\text{液}gV_\\text{排}=\\rho_\\text{物}gV')+'。',
      '将密度比乘总体积求浸入体积，再用总体积相减。'))]],
    12: [[3, [
      [100,2,300,5], [160,3,640,8], [240,1,400,10], [320,2,800,16], [150,4,800,10],
    ].map(([weight,height,input,distance])=>problem('hard','使用起重装置把 '+weight+' N 货物向上提升 '+height+' m。拉绳端移动 '+distance+' m，共输入 '+input+' J。求效率和平均拉力。',
      unit(weight*height/input*100,'%').replace(' %','%')+'，'+unit(input/distance,'N')+'。',
      '有用功为货物重力乘提升高度：'+latex('W_\\text{有}='+weight+'\\times'+height)+' J，再除输入功得到效率。',
      '用输入功除拉绳端的位移，得到沿拉绳方向平均拉力。'))]],
    13: [[3, [
      [0.5,12,28], [0.3,25,45], [0.6,18,33], [0.8,20,25], [0.2,22,47],
    ].map(([mass,from,to])=>problem('medium','把 '+mass+' kg 水从 '+from+' ℃ 加热到 '+to+' ℃。水的比热取 4200 J/(kg·℃)，求吸热量。',
      unit(4200*mass*(to-from),'J')+'。',
      '温度变化是终温减初温，得 '+(to-from)+' ℃。',
      latex('Q=cm\\Delta T')+'，代入水的比热和质量；计算的是水吸收的热量。'))]],
    17: [[4, [
      [6,4,8], [9,6,12], [12,4,6], [8,3,6], [10,4,10], [18,9,18],
    ].map(([voltage,r1,r2])=>problem('hard','理想 '+voltage+' V 电源上，'+r1+' Ω 与 '+r2+' Ω 的两个电阻原串联，改成并联。两种总电流各是多少，怎样用结果验证两种总电阻大小？',
      '串联 '+unit(voltage/(r1+r2),'A')+'、并联 '+unit(voltage/r1+voltage/r2,'A')+'；并联总电阻更小。',
      '串联总电阻是阻值和，用总电压除以它。',
      '并联每支路电压均为电源电压，求各电流再相加。',
      '使用同一电源时，总电流更大意味着等效电阻更小。'))]],
    18: [[4, [
      [12,2,1,20], [24,3,1.5,10], [9,1.8,0.5,30], [18,2.5,1,12], [36,4,2,25],
    ].map(([voltage,current,resistance,time])=>problem('hard','电动机端电压 '+voltage+' V、电流 '+current+' A、绕组 '+resistance+' Ω，稳定运行 '+time+' s。只计绕组热损耗时，分别求机械输出能量和热量。',
      '机械能 '+unit(voltage*current*time-current**2*resistance*time,'J')+'，绕组热量 '+unit(current**2*resistance*time,'J')+'。',
      '输入电能是 '+latex('W=UIt')+'，绕组发热为 '+latex('Q=I^2Rt')+'。',
      '扣除热量得到机械能。不能把总输入电压直接作为绕组电阻的电压降来算热量。'))]],
  },
  chemistry: {
    2: [[1, [
      [300,21], [450,20.5], [650,21], [180,21], [720,20.8],
    ].map(([air,percentage])=>problem('medium','同温同压下有 '+air+' mL 干空气，测得氧气的体积分数为 '+percentage+'%。估算氧气与其余气体体积。',
      unit(air*percentage/100,'mL')+' 和 '+unit(air*(1-percentage/100),'mL')+'。',
      '给出的是体积占比，同条件下总气体体积乘比例得到氧气体积。',
      '用总体积减去氧气体积，求其余气体。'))]],
    4: [[4, [
      ['CaCO3','Ca',40,100,25], ['CO2','C',12,44,88], ['H2O','H',2,18,36],
      ['MgO','Mg',24,40,60], ['Fe2O3','Fe',112,160,40], ['NH3','N',14,17,51],
    ].map(([formula,element,part,total,mass])=>problem('medium','纯样品 '+latex('\\ce{'+formula+'}')+' 的质量为 '+mass+' g。化学式中 '+element+' 的相对质量贡献为 '+part+'，总相对质量 '+total+'。求样品所含该元素的质量。',
      unit(Number(mass)*Number(part)/Number(total),'g')+'。',
      '元素质量分数等于该元素相对质量贡献除以总相对质量。',
      '样品质量乘以分数 '+part+'/'+total+'。'))]],
    5: [[3, [
      [25,80,4], [40,75,8], [30,60,6], [50,90,15], [45,80,12], [20,50,4],
    ].map(([sample,purity,collected])=>problem('hard','矿石样品 '+sample+' g，含 '+purity+'% 碳酸钙，杂质不产气。理论上 100 g 碳酸钙对应 44 g 二氧化碳，实测回收到 '+collected+' g，求理论量和回收比例。',
      '理论 '+unit(sample*purity*44/10000,'g')+'，回收 '+unit(collected/(sample*purity*44/10000)*100,'%').replace(' %','%')+'。',
      '实际参与计算的碳酸钙是样品总量乘纯度。',
      '由配平反应的质量比乘 '+latex('44/100')+' 得理论产量，实收除理论再换成百分数。'))]],
    7: [[2, [
      [40,0.2,0.5], [32,0.4,0.6], [45,0.3,0.6], [28,0.5,0.7], [50,0.15,0.8],
    ].map(([heat,mass,efficiency])=>problem('medium','某燃料的热值为 '+heat+' MJ/kg，消耗 '+mass+' kg，热量利用率 '+efficiency*100+'%。求完全燃烧的理论总放热与有用热量。',
      unit(heat*mass,'MJ')+'、'+unit(heat*mass*efficiency,'MJ')+'。',
      '理论总放热使用热值乘质量，单位仍为 MJ。',
      '实际送达目标的有用热量等于理论总量乘利用率。'))]],
    8: [[3, [
      [200,80,90], [150,60,75], [250,72,80], [80,75,90], [300,85,70], [500,70,80],
    ].map(([sample,purity,recovery])=>problem('hard','由 '+sample+' g 矿样提取铁；矿样含 '+purity+'% 氧化铁，氧化铁中铁占 70%，过程只回收理论铁量的 '+recovery+'%。最终得到多少铁？',
      unit(sample*purity/100*.7*recovery/100,'g')+'。',
      '先乘矿石纯度得纯氧化铁量，杂质不计为氧化铁。',
      '乘氧化铁的铁元素质量分数，得到理论铁量，再乘过程回收率。'))]],
    9: [[2, [
      [30,12,60], [60,25,80], [45,20,100], [50,35,120], [42,18,75], [70,30,90],
    ].map(([warm,cold,water])=>problem('hard','某溶质在两个温度下的溶解度是 '+warm+' g 和 '+cold+' g。用 '+water+' g 水制成较高溶解度时的饱和溶液，降到较低溶解度时、不损失水。析出多少无水晶体？',
      unit((warm-cold)*water/100,'g')+'。',
      '溶解度以 100 g 溶剂为基准。原先溶解量为 '+latex(warm+'\\times'+water+'/100')+' g。',
      '降温后仍可溶量为 '+latex(cold+'\\times'+water+'/100')+' g，两者相减为析出量。'))],
    [3, [
      [50,18,9], [90,15,6], [80,12,8], [100,24,16], [75,16,10], [120,25,15],
    ].map(([mass,start,target])=>problem('medium','有 '+mass+' g 的 '+start+'% 溶液。在已溶物不损失、也无残水的条件下加纯水，使质量分数变为 '+target+'%。求加水质量。',
      unit(mass*start/target-mass,'g')+'。',
      '溶质不变，为 '+latex(mass+'\\times'+start+'\\%')+' g。',
      '用该质量除以目标分数，求末溶液质量；末质量减初质量就是加水量。'))]],
    10: [[2, [
      [12,2,11,3], [9,4,12,3], [8,3,8,2], [8,2,5,3], [23,2,17,3], [5,2,3,4],
    ].map(([a,av,b,bv])=>problem('hard','在酸碱粒子配对模型中，酸液 '+a+' mL、每 mL 有 '+av+' 单位酸粒子，碱液 '+b+' mL、每 mL 有 '+bv+' 单位碱粒子。按 1:1 配对，判断是否过量和过量量。',
      a*av===b*bv ? '恰好配对，无过量。' : (a*av>b*bv?'酸':'碱')+'过量，剩 '+Math.abs(a*av-b*bv)+' 单位。',
      '酸的总量为 '+a*av+' 单位，碱的总量为 '+b*bv+' 单位。',
      '每次配对等量消耗，剩余是较多一方的总量减较少一方。'))]],
    12: [[1, [
      [340,32,230,48], [260,25,190,40], [410,35,320,30], [120,100,240,50], [150,80,205,55],
    ].map(([a,ma,b,mb])=>problem('medium','A、B 每 100 g 分别含钠 '+a+' mg、'+b+' mg。一次吃 A '+ma+' g 或 B '+mb+' g，分别估算钠量并比较。',
      'A '+unit(a*ma/100,'mg')+'，B '+unit(b*mb/100,'mg')+'，'+(a*ma===b*mb?'摄入量相同':a*ma>b*mb?'A 更多':'B 更多')+'。',
      '每 100 g 标示不是每包或每份的实际含量。',
      '分别乘份量相对 100 g 的比例，然后用相同单位比较。'))]],
  },
}
