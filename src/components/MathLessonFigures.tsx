import type { ReactNode } from 'react'

const ink = (d: string, className?: string) => <path d={d} className={className}/>
const text = (x: number,y: number,value: string) => <text x={x} y={y}>{value}</text>
const dot = (x: number,y: number) => <circle cx={x} cy={y} r="4" className="fig-dot"/>
const box = (x: number,y: number,w: number,h: number,tone='fig-fill') =>
  <rect x={x} y={y} width={w} height={h} className={tone}/>
const wire = (x: number,y: number,u: number,v: number) => ink('M'+x+' '+y+'L'+u+' '+v,'fig-dash')
function arrow(x: number,y: number,u: number,v: number,tone='fig-accent') {
  const angle=Math.atan2(v-y,u-x)
  const a=u-8*Math.cos(angle),b=v-8*Math.sin(angle)
  const dx=4*Math.sin(angle),dy=4*Math.cos(angle)
  return ink('M'+x+' '+y+'L'+u+' '+v+'M'+(a-dx)+' '+(b+dy)+'L'+u+' '+v+' '+(a+dx)+' '+(b-dy),tone)
}
function grid(x: number,y: number,columns: number,rows: number,step: number,tone='fig-dash') {
  const vertical=Array.from({length:columns+1},(_,i)=>'M'+(x+i*step)+' '+y+'v'+rows*step)
  const horizontal=Array.from({length:rows+1},(_,i)=>'M'+x+' '+(y+i*step)+'h'+columns*step)
  return ink([...vertical,...horizontal].join(''),tone)
}
function cell(x:number,y:number,w:number,h:number,s:string,tone?:string) {
  return <>{box(x,y,w,h,tone)}{text(x+w/2,y+h/2+5,s)}</>
}

type Point = [number,number]
function triangleMarks(points: [Point,Point,Point],labels:string[]) {
  return <>
    <polygon points={points.map(p=>p.join(',')).join(' ')} className="fig-fill"/>
    {points.map(([x,y],i)=>{
      const [u,v]=points[(i+1)%3]
      const length=Math.hypot(u-x,v-y)
      const dx=(u-x)/length,dy=(v-y)/length
      return <g key={i}>{Array.from({length:i+1},(_,j)=>{
        const tx=(x+u)/2+(j-i/2)*6*dx,ty=(y+v)/2+(j-i/2)*6*dy
        return <line key={j} x1={tx+4*dy} y1={ty-4*dx}
          x2={tx-4*dy} y2={ty+4*dx} className="fig-accent"/>
      })}{text(x,y+(y<90?-9:17),labels[i])}</g>
    })}
  </>
}

export const mathLessonFigures: Record<string,ReactNode> = {
  'sign-reference': <>
    {[54,129].map((y,i)=><g key={y}>{arrow(56,y,337,y,'')}{text(34,y+4,i===0?'原轴':'新轴')}
      {[0,1,2,3].map(n=><g key={n}>{ink('M'+(77+72*n)+' '+(y-5)+'v10')}{text(77+72*n,y+23,String(3*n-(i?6:0)))}</g>)}
      {dot(149,y)}{dot(293,y)}</g>)}
    {wire(149,56,149,124)}{wire(293,56,293,124)}{text(149,33,'平台 A')}{text(293,33,'平台 B')}
    {text(222,178,'位置不动，零点改变')}
  </>,
  'walk-change': <>
    {arrow(35,88,342,88,'')}{[60,150,180,270].map((x,i)=><g key={x}>{ink('M'+x+' 83v10')}{text(x,112,['−4','−1','0','3'][i])}</g>)}
    {arrow(60,55,270,55)}{arrow(270,133,150,133,'fig-second')}
    {wire(60,55,60,88)}{wire(270,55,270,133)}{wire(150,88,150,133)}
    {text(166,42,'向右 7 格')}{text(210,155,'向左 4 格')}
  </>,
  'balance-model': <>
    {ink('M56 104H328M192 104l-20 39h40zM57 96h125m20 0h125','fig-fill')}
    {cell(62,58,35,31,'x','fig-shade')}{cell(102,58,35,31,'x','fig-shade')}
    {[0,1,2].map(i=><circle key={i} cx={145+11*i} cy="83" r="4" className="fig-fill"/>)}
    {Array.from({length:11},(_,i)=><circle key={i} cx={211+10*i} cy="83" r="4" className="fig-fill"/>)}
    {text(109,41,'2 盒与 3 块')}{text(264,41,'11 块')}
    {text(192,170,'两边同减 3 块，再把右盘均分')}
  </>,
  'box-strip': <>
    {box(37,72,310,43)}{ink('M132 72v43m60-43v43m95-43v43','fig-dash')}
    {box(37,21,95,51,'fig-shade')}{box(192,115,95,51,'fig-shade')}
    {text(84,51,'底面')}{text(241,146,'底面')}
    {[84,162,240,317].map((x,i)=><g key={i}>{text(x,98,'侧面 '+(i+1))}</g>)}
  </>,
  'parallel-logic': <>
    {[23,213].map((x,i)=><g key={x}>
      {ink('M'+x+' 51h144m-144 42h144M'+(x+40)+' 127l63-101')}{text(x+106,71,'α')}{text(x+53,87,'β')}
      {text(x+72,147,i===0?'角关系 → 平行':'平行 → 角关系')}
      {i===1&&ink('M'+(x+25)+' 46l7 5-7 5m0 32 7 5-7 5','fig-accent')}
    </g>)}
    {text(90,174,'判定')}{text(286,174,'性质')}
  </>,
  'translation-grid': <>
    {grid(31,31,17,7,18)}
    {ink('M67 139L85 85l54 54z','fig-fill')}{ink('M211 103l18-54 54 54z','fig-shade')}
    {arrow(85,85,229,49)}{arrow(139,139,283,103,'fig-second')}
    {text(83,160,'原图')}{text(272,131,'平移后的图')}
  </>,
  'root-branches': <>
    {cell(37,65,64,48,'9')}{cell(215,32,61,42,'3','fig-shade')}{cell(215,113,61,42,'−3')}
    {arrow(103,88,208,53)}{arrow(103,88,208,134,'fig-second')}
    {text(155,65,'平方根')}{text(158,123,'平方根')}{text(326,59,'算术平方根')}
  </>,
  'system-meet': <>
    {arrow(42,140,341,140,'')}{arrow(73,155,73,25,'')}
    {ink('M74 128L307 32','fig-accent')}{ink('M74 42L307 138','fig-second')}
    {dot(178.4,85)}{wire(178.4,85,178.4,140)}{wire(73,85,178.4,85)}
    {text(292,26,'等式①')}{text(307,159,'等式②')}{text(207,77,'公共解')}
  </>,
  'boundary-endpoints': <>
    {[59,129].map((y,i)=><g key={y}>
      {arrow(54,y,344,y,'')}{arrow(174,y,339,y,i===0?'fig-accent':'fig-second')}
      {i===0?dot(174,y):<circle cx="174" cy={y} r="6" className="fig-open"/>}
      {text(174,y+22,'2')}{text(92,y-11,i===0?'包含端点':'不含端点')}
      {text(271,y-13,i===0?'x ≥ 2':'x > 2')}
    </g>)}
  </>,
  'hist-boundary': <>
    {arrow(63,141,345,141,'')}{arrow(63,141,63,27,'')}
    {[[62,101,59,40],[121,61,59,80],[180,81,59,60],[239,121,59,20]].map(([x,y,w,h],i)=><g key={x}>
      {box(x,y,w,h,i%2?'fig-fill':'fig-shade')}{text(x,163,String(40+i*10))}
    </g>)}
    {text(298,163,'80')}{text(309,180,'数值')}{text(60,20,'频数')}
    {[0,2,4,6,8].map(n=><g key={n}>{ink('M57 '+(141-10*n)+'h6')}{text(44,146-10*n,String(n))}</g>)}
  </>,
  'triangle-lines': <>
    {ink('M25 122L53 40 126 122z','fig-fill')}{arrow(53,40,75.5,122)}
    {ink('M49 117v10m52-10v10')}{text(73,155,'中线')}
    {ink('M142 122L164 37 243 122z','fig-fill')}{arrow(164,37,164,122)}
    {ink('M164 112h10v10')}{text(192,155,'高')}
    {ink('M259 122L310 41 360 122z','fig-fill')}{arrow(310,41,310,122)}
    {ink('M295 65Q302 69 310 69Q319 69 325 65','fig-second')}{text(310,155,'角平分线')}
  </>,
  'matching-order': <>
    {triangleMarks([[96,36],[48,129],[158,129]],['A','B','C'])}
    {triangleMarks([[276,143],[324,50],[214,50]],['D','F','E'])}
    {text(189,174,'用对应边的刻记匹配对应顶点')}
  </>,
  'square-parts': <>
    {box(113,29,146,146)}{box(113,29,101,101,'fig-shade')}
    {ink('M214 29v146M113 130h146')}
    {text(165,21,'a')}{text(236,21,'b')}{text(101,80,'a')}{text(101,155,'b')}
    {text(163,84,'a²')}{text(236,84,'ab')}{text(163,155,'ab')}{text(236,155,'b²')}
    {text(316,93,'两块 ab')}
  </>,
  'rational-gate': <>
    {cell(19,61,104,51,'整式候选')}{cell(141,61,103,51,'排除分母 0','fig-shade')}{cell(263,61,103,51,'验回原方程')}
    {arrow(124,85,139,85)}{arrow(245,85,261,85)}
    {text(71,139,'可能是根')}{text(193,139,'定义域检查')}{text(314,139,'确认解')}
  </>,
  'pythagoras-squares': <>
    {ink('M156 62V17h45v45z','fig-shade')}{ink('M156 62H96v60h60z','fig-fill')}
    {ink('M201 62l60 45-45 60-60-45z','fig-shade')}
    {ink('M156 62h45l-45 60z')}{ink('M156 72h10V62')}
    {text(178,43,'3²')}{text(126,98,'4²')}{text(211,117,'5²')}
    {text(304,114,'9 + 16 = 25')}
  </>,
  'quad-family': <>
    {cell(137,17,110,33,'平行四边形')}{cell(49,82,102,32,'矩形','fig-shade')}{cell(232,82,102,32,'菱形','fig-shade')}
    {cell(143,141,98,31,'正方形')}{arrow(162,51,109,80)}{arrow(220,51,272,80)}
    {arrow(118,116,159,140,'fig-second')}{arrow(271,116,225,140,'fig-second')}
    {text(90,57,'一个直角')}{text(303,57,'邻边相等')}
  </>,
  'function-vertical': <>
    {ink('M34 100h127m-70 49V33M218 100h131m-65 49V33')}
    <circle cx="91" cy="94" r="42" className="fig-fill"/>
    {ink('M223 131L344 42','fig-accent')}{wire(111,31,111,146)}{wire(283,29,283,148)}
    {dot(111,57.1)}{dot(111,130.9)}{dot(283,86.9)}
    {text(90,174,'同一输入有两个输出')}{text(284,174,'同一输入只有一个输出')}
  </>,
  'slope-step': <>
    {arrow(43,145,342,145,'')}{arrow(83,156,83,22,'')}
    {ink('M64 134L297 27','fig-accent')}
    {ink('M83 125.3H215V64.6','fig-second')}
    {dot(83,125.3)}{dot(215,64.6)}
    {text(63,117,'b')}{text(153,116,'横向变化')}{text(266,92,'纵向变化')}{text(348,159,'x')}{text(98,20,'y')}
  </>,
  'same-mean-spread': <>
    {arrow(44,63,343,63,'')}{arrow(44,126,343,126,'')}{wire(192,25,192,150)}
    {[162,192,222].map(x=><g key={x}>{dot(x,63)}</g>)}
    {[72,192,312].map(x=><g key={x}>{dot(x,126)}</g>)}
    {text(27,68,'甲')}{text(26,131,'乙')}{text(192,171,'中心 6')}{text(72,149,'2')}{text(312,149,'10')}
  </>,
  'roots-geometry': <>
    {[115,90,69].map((bottom,i)=>{
      const x=10+126*i,y=40
      return <g key={i}>{ink('M'+x+' 90h110M'+(x+55)+' 126V29')}
        {ink('M'+(x+10)+' '+y+'Q'+(x+55)+' '+(2*bottom-y)+' '+(x+100)+' '+y,'fig-accent')}
        {text(x+55,154,['两个实根','一个重根','无实根'][i])}</g>
    })}
  </>,
  'parabola-transform': <>
    {[23,212].map((left,index)=>{
      const xOrigin=left+56,axis=xOrigin+25,sign=index===0?1:-1
      const y=(value:number)=>93-19*value
      const curve=Array.from({length:57},(_,i)=>{
        const x=-1+4*i/56
        return (xOrigin+25*x)+','+y(sign*((x-1)**2-2))
      }).join(' ')
      return <g key={left}>
        {arrow(left,93,left+144,93,'')}{arrow(xOrigin,148,xOrigin,34,'')}
        {wire(axis,36,axis,147)}<polyline className="fig-accent" points={curve}/>
        {dot(axis,y(-2*sign))}{dot(xOrigin,y(-sign))}{dot(xOrigin+50,y(-sign))}
        {text(left+82,23,index===0?'y = (x − 1)² − 2':'y = −(x − 1)² + 2')}
        {text(axis,159,'x = 1')}
        {text(left+83,180,index===0?'顶点 (1, −2)':'顶点 (1, 2)')}
      </g>
    })}
  </>,
  'parabola-sign': <>
    {arrow(30,94,350,94,'')}{arrow(193,156,193,19,'')}
    {ink('M70 40Q192 222 314 40','fig-accent')}{dot(114,94)}{dot(270,94)}
    {wire(114,94,114,143)}{wire(270,94,270,143)}
    {text(114,162,'x₁')}{text(270,162,'x₂')}{text(65,84,'y > 0')}{text(193,181,'中间 y < 0')}{text(318,84,'y > 0')}
  </>,
  'center-midpoint': <>
    {ink('M56 67L121 32 132 72z','fig-fill')}{ink('M328 111L263 146 252 106z','fig-shade')}
    {wire(56,67,328,111)}{wire(121,32,263,146)}
    {dot(192,89)}{text(192,110,'O')}{text(54,60,'A')}{text(334,131,'A′')}{text(123,24,'B')}{text(262,166,'B′')}
  </>,
  'arc-angle': <>
    <circle cx="190" cy="88" r="65" className="fig-fill"/>
    {ink('M138 127L190 23 242 127M138 127L190 88 242 127')}
    {ink('M138 127A65 65 0 0 0 242 127','fig-accent')}
    {dot(190,88)}{text(180,80,'O')}{text(190,17,'C')}{text(122,140,'A')}{text(258,140,'B')}{text(190,176,'不经过 C 的弧')}
  </>,
  'tree-replacement': <>
    {[22,212].map((x,i)=><g key={x}>
      {text(x+65,31,i===0?'有放回':'无放回')}
      {cell(x,75,30,29,'A')}
      {i===0&&<>{arrow(x+31,87,x+90,65)}{cell(x+94,48,32,30,'A','fig-shade')}</>}
      {arrow(x+31,90,x+90,118)}{cell(x+94,104,32,30,'B')}
      {text(x+14,153,'首次')}{text(x+109,153,'再次')}
    </g>)}
  </>,
  'reciprocal-area': <>
    {box(55,82,68,56,'fig-shade')}{ink('M55 110h136v28H55z','fig-second')}
    {arrow(55,138,343,138,'')}{arrow(55,144,55,18,'')}
    <polyline className="fig-accent" points={Array.from({length:78},(_,i)=>{
      const x=1+i/13
      return (55+34*x)+','+(138-112/x)
    }).join(' ')}/>
    {dot(123,82)}{dot(191,110)}{text(142,69,'(2,4)')}{text(223,100,'(4,2)')}
    {text(57,158,'O')}{text(310,163,'xy = 8')}
  </>,
  'scale-area': <>
    {box(62,71,54,54,'fig-fill')}{grid(62,71,2,2,27,'')}
    {arrow(139,98,216,98)}{box(244,39,108,108,'fig-shade')}{grid(244,39,4,4,27,'')}
    {text(90,151,'4 个格')}{text(177,78,'边长 ×2')}{text(300,171,'16 个格')}
  </>,
  'sight-height': <>
    {ink('M44 151h296M76 151v-35h229V26M305 116v35M76 116L305 26')}
    {ink('M291 116v-14h14M111 116a35 35 0 0 0-2-13','fig-accent')}
    {text(132,107,'仰角')}{text(197,137,'水平距离')}{text(55,138,'眼高')}{text(331,74,'高度差')}
  </>,
  'blocks-max': <>
    {box(45,42,86,86)}{grid(45,42,2,2,43,'')}
    {text(66,69,'2')}{text(109,69,'1')}{text(66,114,'1')}{text(109,114,'3')}
    {arrow(87,165,87,137)}{arrow(152,86,216,86)}
    {box(243,85,32,49)}{box(275,61,32,73,'fig-shade')}{grid(243,85,1,2,24,'')}
    {ink('M275 85h32m-32 24h32')}{text(260,154,'2 格')}{text(293,154,'3 格')}
    {text(289,40,'主视轮廓')}
  </>,
}
