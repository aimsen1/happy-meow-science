type Axis = [label:string, unit:string, min:number, max:number, step:number, start:number]
interface Model {
  x: Axis
  y: Axis
  output: [label:string,unit:string]
  value: (x:number,y:number)=>number
  explanation: string
}
export const models = {
  'echo-lab': {
    x: ['距离','m',10,120,5,50], y: ['声速','m/s',320,360,5,340],
    output: ['往返时间','ms'], value: (x,y)=>2000*x/y,
    explanation: '声波原路返回，时间为两倍距离除以声速。假设空气均匀、反射面静止，忽略风速。',
  },
  'pinhole-lab': {
    x: ['物到孔','cm',20,80,5,40], y: ['孔到屏','cm',10,60,5,20],
    output: ['像高','cm'], value: (x,y)=>10*y/x,
    explanation: '物高 10 cm，像高与物高之比等于屏距与物距之比。按理想小孔和直线传播计算，忽略亮度及衍射。',
  },
  'spring-lab': {
    x: ['拉力','N',0,6,0.5,2], y: ['劲度系数','N/m',50,150,10,100],
    output: ['伸长量','cm'], value: (x,y)=>100*x/y,
    explanation: '弹簧原长 8 cm。在模型的弹性限度内，伸长量等于拉力除以劲度系数，算出的米再换成厘米。',
  },
  'friction-lab': {
    x: ['压力','N',2,20,2,10], y: ['动摩擦因数','',0.1,0.6,0.1,0.3],
    output: ['测力计示数','N'], value: (x,y)=>x*y,
    explanation: '木块始终向右匀速滑动，水平拉力与滑动摩擦力等大。拓展模型取滑动摩擦力等于动摩擦因数乘压力，不描述起动阶段。',
  },
  'pulley-lab': {
    x: ['货物重力','N',10,100,5,40], y: ['动滑轮重力','N',0,20,2,10],
    output: ['机械效率','%'], value: (x,y)=>100*x/(x+y),
    explanation: '两段绳竖直承重，匀速提升 1 m，绳端上升 2 m。忽略绳重和摩擦，效率为货物重力与总重力之比。',
  },
  'calorimetry-lab': {
    x: ['质量','kg',0.2,1,0.1,0.5], y: ['比热容','J/(kg·℃)',1000,4200,200,4200],
    output: ['温升','℃'], value: (x,y)=>8400/(x*y),
    explanation: '初温 20 ℃，每次吸热 8400 J。温升等于热量除以质量和比热容的乘积，假设无物态变化且比热容不变。',
  },
  'joule-lab': {
    x: ['电流','A',0,2,0.1,1], y: ['通电时间','s',5,60,5,20],
    output: ['产生热量','J'], value: (x,y)=>10*x*x*y,
    explanation: '固定电阻 10 Ω，热量等于电流平方乘电阻和时间。图中刻度表示累计产热量，不表示温度。',
  },
  'compass-lab': {
    x: ['向北电流','A',-3,3,0.5,1], y: ['线针间距','cm',1,5,0.5,2],
    output: ['向东偏角','°'], value: (x,y)=>-Math.atan(x/y)*180/Math.PI,
    explanation: '俯视沿南北方向的长直导线，磁针在导线正下方。取地磁水平分量向北 20 μT，导线磁场大小为 20×电流绝对值÷间距（厘米）μT。北向电流使北极向西偏，负电流表示向南。',
  },
} satisfies Record<string, Model>
export type ModelId = keyof typeof models
export const round = (value:number) => Number(value.toFixed(2))
