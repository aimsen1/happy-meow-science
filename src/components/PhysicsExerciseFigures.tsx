import type { ReactNode } from 'react'
import { arrow, box, flow, lamp, line, meter, point, ring, text, wave } from './PhysicsFigures'

function cylinder(x: number, level: number, stone = false) {
  const y = (value: number) => 143-(value-20)*2.5
  const bottom = y(level)
  return <g>
    {line('M'+(x-26)+' 34v125h52V34m-34 126h68','fig-fill')}
    {line('M'+(x-25)+' '+(bottom-5)+'q25 10 50 0V158H'+(x-25)+'z','fig-shade')}
    {Array.from({length:22},(_,i)=>{
      const value=20+i*2
      return <g key={value}>{line('M'+(x+26)+' '+y(value)+'h-'+(value%10===0?16:8))}
        {value%10===0&&text(x+44,y(value)+5,String(value))}</g>
    })}
    {stone&&<ellipse cx={x-4} cy="143" rx="13" ry="10" className="fig-fill"/>}
    {text(x+41,29,'mL')}
  </g>
}

function branches(twoSwitches: boolean) {
  return <>
    {line('M76 104V57h44m34 0h84m26 0h44v47M120 57l30-16')}
    {line(twoSwitches?'M76 104h44m34 0h84m26 0h44M120 104l30-16':'M76 104h162m26 0h44')}
    {line('M76 104v44h111m12 0h109v-44m-121 32v24m12-20v16')}
    {point(76,104)}{point(308,104)}{point(120,57)}{point(154,57)}
    {twoSwitches&&<>{point(120,104)}{point(154,104)}{text(137,129,'S₂')}</>}
    {lamp(251,57)}{lamp(251,104)}{text(251,34,'L₁')}{text(251,129,'L₂')}
    {text(136,32,twoSwitches?'S₁':'S')}{text(61,109,'A')}{text(324,109,'B')}{text(174,165,'+')}
  </>
}

function dial() {
  function polar(radius: number, tick: number) {
    const angle = (-150+tick*4)*Math.PI/180
    return [190+radius*Math.cos(angle),140+radius*Math.sin(angle)] as const
  }
  const arcStart = polar(107,0).join(' ')
  const arcEnd = polar(107,30).join(' ')
  const needle = polar(104,18)
  return <>
    {line('M'+arcStart+'A107 107 0 0 1 '+arcEnd)}
    {Array.from({length:31},(_,i)=>{
      const major=i%10===0
      const [x,y]=polar(major?91:99,i)
      const [lx,ly]=polar(122,i)
      return <g key={i}>{line('M'+polar(107,i).join(' ')+'L'+x+' '+y)}
        {major&&text(lx,ly+4,String(i/10))}</g>
    })}
    {arrow(190,140,...needle,'fig-second')}{point(190,140)}
    {text(190,161,'A')}{text(190,180,'0–0.6 A / 0–3 A')}
  </>
}

export const physicsExerciseFigures: Record<string, ReactNode> = {
  waves: <>{line('M57 46h277m-277 69h277','fig-dash')}{wave(57,46,277,23,2)}{wave(57,115,277,14,4)}
    {text(35,51,'甲')}{text(35,120,'乙')}{arrow(57,149,334,149)}{text(194,174,'相同时间范围')}</>,
  thermometer: <>{box(161,15,26,130)}{ring(174,146,13)}
    <path d="M174 146V90" className="fig-second" style={{strokeWidth:7}}/>
    {Array.from({length:23},(_,i)=>{
      const value=10-i,y=20+i*5
      return <g key={value}>{line('M193 '+y+'h'+(value%5===0?19:10))}
        {value%5===0&&text(231,y+5,String(value))}</g>
    })}{text(232,150,'℃')}</>,
  pinhole: <>{arrow(50,115,50,55)}{point(50,55)}{line('M140 30v50m0 10v64M230 36v119M320 15v142')}
    {line('M217 55h26m-26 60h26M307 25h26m-26 120h26','fig-dash')}
    {text(253,60,'1')}{text(253,120,'2')}{text(344,30,'3')}{text(344,150,'4')}
    {text(50,157,'发光物')}{text(140,174,'小孔')}{text(230,174,'近屏')}{text(320,174,'远屏')}</>,
  'mirror-angle': <>{line('M40 122h302m-288 0-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12m34-12-12 12')}
    {line('M196 22v115','fig-dash')}{arrow(46,42,196,122)}{line('M147 122a49 49 0 0 1 6-23','fig-second')}
    {text(128,107,'28°')}{text(196,17,'法线')}{text(194,160,'水平镜面')}</>,
  refraction: <>{box(28,77,326,89,'fig-shade')}{line('M190 24v141','fig-dash')}
    {arrow(128,145,190,77)}{arrow(190,77,315,29,'fig-second')}
    {point(128,145)}{point(128,101)}{point(242,118)}{point(190,77)}
    {text(109,150,'A')}{text(109,105,'B')}{text(258,122,'C')}{text(205,69,'O')}{text(330,21,'眼')}
    {text(51,65,'空气')}{text(51,105,'水')}</>,
  lens: <>{line('M28 96h325','fig-dash')}{line('M172 22q-23 74 0 148 23-74 0-148z','fig-fill')}
    {arrow(35,50,172,50)}{line('M172 50H333M172 50L333 159M172 50L333 98','fig-second')}
    {point(104,96)}{point(240,96)}{text(104,115,'F')}{text(240,115,'F')}
    {text(348,55,'A')}{text(348,166,'B')}{text(348,103,'C')}</>,
  eye: <>{[[14,104],[202,341]].map(([x,focus],i)=><g key={x}>
    {line('M'+(x+43)+' 43q-18 49 0 98 18-49 0-98z','fig-fill')}
    {line('M'+(x+120)+' 42v100','fig-dash')}
    {line('M'+x+' 61h43L'+focus+' 92 '+(x+157)+' '+(92+(x+157-focus)*.45),'fig-accent')}
    {line('M'+x+' 123h43L'+focus+' 92 '+(x+157)+' '+(92-(x+157-focus)*.45),'fig-second')}
    {text(x+80,164,i===0?'甲':'乙')}
  </g>)}</>,
  cylinder: <>{cylinder(111,30)}{cylinder(273,54,true)}{text(111,180,'放入前')}{text(273,180,'浸没后')}</>,
  forces: <>{line('M57 143h270V39z','fig-fill')}<rect x="162.5" y="60" width="45" height="34" rx="2" className="fig-shade" transform="rotate(-21 185 77)"/>
    {arrow(185,77,185,153,'fig-second')}{arrow(185,77,165,25)}{arrow(185,77,258,49)}
    {text(185,174,'A')}{text(165,18,'B')}{text(270,48,'C')}</>,
  pairs: <>{line('M86 141h210m-185 0v18m160-18v18')}{box(136,91,112,49,'fig-shade')}{box(153,41,78,50)}
    {text(196,69,'A')}{text(196,120,'B')}{arrow(165,88,165,25)}{arrow(221,95,221,134)}{arrow(183,54,183,126,'fig-second')}
    {text(154,23,'1')}{text(231,132,'2')}{text(174,124,'3')}</>,
  pressure: <>{line('M32 129h145M198 129h154')}{line('M50 83h80v43H50zM50 83l33-25h80v43l-33 25m0-43 33-25','fig-fill')}
    {line('M215 59h80v67h-80zM215 59l22-16h80v67l-22 16m0-67 22-16','fig-shade')}
    {text(95,149,'10 cm')}{text(160,116,'6 cm')}{text(259,149,'10 cm')}{text(324,123,'3 cm')}
    {text(99,174,'甲')}{text(269,174,'乙')}</>,
  float: <>{[[35,60],[214,80]].map(([x,level],i)=><g key={x}>
    {box(x,level,134,154-level,'fig-shade')}{line('M'+x+' 38v116h134V38')}
    {box(x+48,40,38,100)}<rect x={x+49} y={level} width="36" height={139-level} fill="var(--fig-shade)" stroke="none"/>
    {line('M'+x+' '+level+'h134','fig-accent')}{text(x+67,176,i===0?'甲':'乙')}
  </g>)}</>,
  work: <>{[31,205].map((x,i)=><g key={x}>{line('M'+x+' 113h143')}{box(x+43,73,46,40)}
    {i===0?arrow(x+88,87,x+137,87):arrow(x+65,72,x+65,29)}
    {arrow(x+36,136,x+122,136,'fig-second')}{text(x+77,161,i===0?'A　位移':'B　位移')}{text(x+100,51,'力')}</g>)}</>,
  lever: <>{line('M73 80h267M190 80l-16 30h32z','fig-fill')}{point(190,80)}
    {arrow(126,80,126,123)}{arrow(318,80,362,105.4,'fig-second')}
    {line('M126 63v-12h64v12m0-12h128v12M318 80h46','fig-dash')}
    {line('M345 80a27 27 0 0 1-3.6 13.5','fig-second')}
    {text(158,44,'6 cm')}{text(255,44,'12 cm')}{text(126,147,'24 N')}{text(189,132,'O')}{text(341,124,'30°')}{text(371,111,'F')}</>,
  'heat-transfer': <>{line('M29 58l8 71h74l8-71z','fig-fill')}{line('M33 85h82','fig-accent')}{line('M98 48l-20 65','fig-second')}
    {line('M151 76q17-15 55-11l14-9q15 4 3 14l-18 19h-54zM154 102h55l18-10q17-2 12 9l-20 18h-65z','fig-fill')}
    {arrow(153,51,208,51)}{arrow(222,134,164,134)}
    {box(274,71,75,57)}{line('M308 99h50m-50-22v43m50-33v24','fig-second')}{arrow(354,54,306,54)}
    {text(75,160,'甲')}{text(193,160,'乙')}{text(310,160,'丙')}</>,
  switch:branches(false),
  branches:branches(true),
  meter:dial(),
  voltage: <>{line('M61 89h39m53 0h79m53 0h39M61 89V36h49m28 0h54v53M61 89v59h116m28 0h119V89')}
    {meter(124,36,'V₁')}{meter(191,148,'V₂')}{box(100,80,53,18)}{box(232,80,53,18)}
    {point(61,89)}{point(192,89)}{point(324,89)}{text(61,111,'A')}{text(192,111,'B')}{text(324,111,'C')}</>,
  slider: <>{box(77,76,231,30)}{line('M77 91H48v29m260-29h28v29M195 75V39h56V25')}
    {arrow(195,54,195,83,'fig-second')}{text(177,64,'P')}{text(251,18,'C')}{text(48,142,'A')}{text(336,142,'B')}</>,
  'series-parallel': <>{line('M32 101V61h19m42 0h22m42 0h14v40h-63m-12 0H32m64-11v22m12-18v14')}
    {box(51,53,42,16)}{box(115,53,42,16)}{text(72,45,'6 Ω')}{text(135,45,'12 Ω')}{text(102,130,'6 V')}
    {line('M220 144V56h46m44 0h48v88h-64m-12 0h-62m62-11v22m12-18v14M220 101h46m44 0h48')}
    {box(266,48,44,16)}{box(266,93,44,16)}{text(289,40,'6 Ω')}{text(289,86,'12 Ω')}
    {point(220,101)}{point(358,101)}{text(288,171,'6 V　乙')}{text(102,171,'甲')}</>,
  rating: <>{box(27,39,152,102)}{box(205,39,152,102,'fig-shade')}
    {text(103,66,'装置甲')}{text(103,94,'1200 W')}{text(103,121,'工作 0.2 h')}
    {text(281,66,'装置乙')}{text(281,94,'60 W')}{text(281,121,'工作 6 h')}</>,
  home: <>{line('M45 27h297M45 53h297M45 79h297','fig-dash')}
    {text(28,32,'L')}{text(28,58,'N')}{text(28,84,'PE')}{box(112,114,177,59)}
    {line('M148 27v55l23 12M148 101v44h32m26 0h24V53m37 26v35')}
    {point(148,27)}{point(230,53)}{point(267,79)}{point(148,82)}{point(148,101)}
    {lamp(193,145)}{text(102,101,'开关')}{text(265,162,'外壳')}</>,
  magnet: <>{box(52,49,177,43)}{box(52,49,88,43,'fig-shade')}{text(96,75,'N')}{text(185,75,'S')}
    {point(288,71)}{text(288,57,'P')}
    {line('M64 142l36-13 36 13-36 13zM245 142l36-13 36 13-36 13z','fig-fill')}
    {line('M64 142l36-13v26zM281 129l36 13-36 13z','fig-shade')}
    {text(88,147,'N')}{text(294,147,'N')}{text(100,177,'A')}{text(281,177,'B')}</>,
  coil: <>{ring(91,86,45)}{line('M132 86a41 41 0 1 0-41 41m-7-5 7 5-7 5','fig-second')}
    {line('M105 47l-11-4 9-6','fig-second')}{text(90,91,'端视图')}{box(199,61,120,52)}
    {[205,225,245,265,285,305].map(x=><g key={x}>{line('M'+x+' 57q18 30 0 61','fig-accent')}</g>)}
    {text(188,91,'A')}{text(333,91,'B')}{text(101,159,'从 A 端观察')}{text(260,159,'侧视图')}</>,
  motor: <>{box(38,57,56,64,'fig-shade')}{box(291,57,56,64)}{text(66,94,'N')}{text(319,94,'S')}
    {ring(142,90,20)}{ring(241,90,20)}{point(142,90,4)}{line('M235 84l12 12m0-12-12 12')}
    {text(141,129,'A')}{text(241,129,'B')}{text(191,160,'⊙ 朝向读者　⊗ 背向读者')}</>,
  signal: <>{line('M53 64a11 11 0 0 1 22 0v23a11 11 0 0 1-22 0zM45 85a19 19 0 0 0 38 0m-19 19v19m-10 0h20')}
    {line('M154 68h76m-76 15h76m-76 15h76','fig-dash')}{line('M299 101c-9-25 2-42 21-42s31 17 21 42m-42-14v17h9V85zm42 0v17h-9V85z','fig-fill')}
    {arrow(98,84,143,84)}{arrow(242,84,286,84)}{text(64,153,'①')}{text(192,153,'②')}{text(320,153,'③')}</>,
  nuclear: <>{flow(['① 反应堆','② 工质','③ 汽轮机','④ 发电机'])}</>,
}
