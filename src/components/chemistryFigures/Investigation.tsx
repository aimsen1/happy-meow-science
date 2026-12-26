import { useId } from 'react'
import type { Scene } from '../../data/chemistry/reasoning'

const ink = 'var(--ink)'
const teal = 'var(--brand)'
const blue = '#3496c8'
const amber = '#dd9033'
const red = '#d6684c'
const steel = '#8199aa'
const label = (x: number, y: number, value: string) => <text x={x} y={y}>{value}</text>
const line = (d: string, stroke = ink, width = 1.6, dash?: string) =>
  <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeDasharray={dash}/>
function drop(x: number, y: number) {
  return <path transform={'translate('+x+' '+y+')'} d="M0 -7Q-10 6 0 7Q10 6 0 -7" fill={blue}/>
}

export function ChemistryScene({ scene, after }: { scene: Scene; after: boolean }) {
  const id = useId()
  const paint = (name: string) => 'url(#' + id + name + ')'
  const glass = paint('glass')
  const liquid = paint('water')
  const sphere = (x: number, y: number, r: number, color: string) => <g>
    <circle cx={x} cy={y} r={r} fill={color}/>
    <circle cx={x} cy={y} r={r} fill={paint('shine')}/>
  </g>
  function draw() {
    switch (scene) {
      case 'meniscus': {
        const eye = after ? 43 : 111
        const crossing = after ? 93 : 111
        return <>
          <path d="M149 22H243L235 31V191Q235 198 228 198H164Q157 198 157 191V31Z" fill={glass} stroke={steel} strokeWidth="2"/>
          <rect x="138" y="197" width="116" height="9" rx="4" fill={steel}/>
          <path d="M159 100Q196 122 233 100V190Q233 196 227 196H165Q159 196 159 190Z" fill={liquid}/>
          {line('M159 100Q196 122 233 100',blue,2)}
          {Array.from({length:15},(_,i)=><g key={i}>{line('M157 '+(48+i*9)+'h'+(i%2?18:9))}</g>)}
          {line('M46 111H281',steel,1.4,'4 4')}
          {line('M48 '+eye+'L196 111',teal,2)}
          <g transform={'translate(45 '+eye+')'}>
            <path d="M-24 0Q-2 -25 24 0Q-2 25 -24 0Z" fill="white" stroke={steel} strokeWidth="2"/>
            {sphere(5,0,9,teal)}<circle cx="7" cy="0" r="4" fill="#143347"/>
          </g>
          {sphere(157,crossing,5,red)}{sphere(196,111,4,teal)}
          {line('M157 '+crossing+'H129V62',red)}
          {label(118,52,'读数点')}{label(50,eye+31,after?'俯视':'平视')}
          {line('M196 118V148H252',teal)}{label(289,153,'最低处')}
          {label(170,229,'同一份水 · 刻度向上增大')}
        </>
      }
      case 'air': {
        // Equal cross-section: 0.6 diagram units per millilitre.
        const y = after ? 146 : 170
        return <>
          <rect x="90" y="50" width="112" height="150" rx="4" fill={glass} stroke={steel} strokeWidth="2"/>
          <rect x="92" y={y} width="108" height={199-y} fill={liquid}/>
          <rect x="92" y="51" width="108" height={y-51} fill="#80b994" opacity=".22"/>
          {after && <rect x="92" y="146" width="108" height="24" fill={amber} opacity=".48"/>}
          {[50,80,110,140,170,200].map((v,i)=><g key={v}>
            {line('M90 '+v+'h13')}{label(62,v+5,String(250-50*i))}
          </g>)}
          {label(62,30,'mL')}{label(146,104,after?'余气':'空气')}
          {line('M203 50h10V'+y+'h-10',teal,2)}
          {label(268,99,after?'160 mL':'200 mL')}
          {line('M204 170H302',steel,1.3,'4 3')}
          {label(265,192,'原水面')}
          {after && <>{line('M198 146H233',amber,2)}{label(277,149,'新增水')}</>}
          {label(170,229,'体积模型 · 不表示实际装置')}
        </>
      }
      case 'sodium':
        return <>
          {[2,8,after?0:1].map((count,i)=>{
            const radius=[39,65,90][i]
            return <g key={i}>
              {count>0 && <circle cx="124" cy="111" r={radius} fill="none" stroke={steel} strokeWidth="1.4"/>}
              {Array.from({length:count},(_,j)=>{
                const a=2*Math.PI*j/count+(i===0?Math.PI/2:0)
                return <g key={j}>{sphere(124+radius*Math.cos(a),111+radius*Math.sin(a),6.5,i===2?amber:blue)}</g>
              })}
            </g>
          })}
          <circle cx="124" cy="111" r="24" fill={red} opacity=".28"/>
          {label(124,116,'+11')}
          {after && <>{line('M211 111h62m-7-6 7 6-7 6',amber,2,'4 3')}{sphere(290,111,7,amber)}</>}
          {label(271,62,after?'Na⁺':'Na')}{label(271,85,after?'10 个电子':'11 个电子')}
          {label(273,144,after?'移出 1 个':'最外层 1 个')}
          {label(170,228,'圆点代表电子 · 核电荷数保持不变')}
        </>
      case 'filter':
        return after ? <>
          {label(170,25,'局部放大 · 颗粒大小仅作示意')}
          <rect x="24" y="45" width="292" height="143" fill={liquid} opacity=".48" rx="8"/>
          {[25,106,187,268].map(x=><g key={x}>
            <rect x={x} y="105" width={x===268?48:61} height="18" rx="5" fill="#d0ae71"/>
            {line('M'+(x+6)+' 113l10 -4 13 8 10 -6','#996932')}
          </g>)}
          <path d="M64 97L69 75L89 65L108 75L120 97L101 105H83Z" fill="#967450" stroke="#695133"/>
          {label(91,60,'泥沙')}{label(286,72,'滤纸')}
          {line('M282 78l8 26',ink)}
          {[96,177,258].map((x,i)=><g key={x}>
            {line('M'+x+' '+(i?59:128)+'V152l-4 -6m4 6 4 -6',teal,2)}
            {sphere(x,170,7,blue)}{sphere(x+17,159,7,amber)}
          </g>)}
          {label(170,215,'水和溶解的离子一起通过')}
        </> : <>
          <path d="M77 45H249L171 125V168H158V125Z" stroke={steel} strokeWidth="2" fill={glass}/>
          <path d="M91 54H236L164 124Z" fill="#dfb579"/>
          <path d="M112 72H215L164 120Z" fill={liquid}/>
          {line('M111 72H216',blue,2)}
          {[139,150,156,169,183].map((x,i)=><g key={x}>{sphere(x,84+i%2*8,4,'#895830')}</g>)}
          {line('M87 12L139 91',steel,6)}{line('M86 12L138 91','white',2)}
          {line('M150 145h8v61q0 5 6 5h89q6 0 6-5v-61h7',steel,2)}
          <path d="M160 191H257V208H160Z" fill={liquid}/>
          {line('M161 167v25',blue,3)}{drop(165,180)}
          {label(44,30,'玻璃棒')}{line('M72 25H94')}
          {label(280,28,'滤纸边缘')}{line('M262 35L232 54')}
          {label(274,87,'液面低于纸边')}{line('M218 81L205 72')}
          {label(72,155,'下端紧靠内壁')}{line('M83 163H156',teal)}
          {label(210,183,'滤液')}
        </>
      case 'balance':
        return <>
          <ellipse cx="170" cy="204" rx="130" ry="11" fill={steel} opacity=".18"/>
          <rect x="58" y="152" width="224" height="50" rx="10" fill={steel}/>
          <rect x="52" y="145" width="236" height="10" rx="5" fill="#527185"/>
          <rect x="107" y="164" width="126" height="28" rx="4" fill="#163b40"/>
          <text x="170" y="184" style={{fill:'#baf5ce',fontSize:19}}>{after?'153.8':'156.0'} g</text>
          <path d="M116 54H125V138Q125 144 131 144H209Q215 144 215 138V54H223" fill={glass} stroke={steel} strokeWidth="2"/>
          <path d="M127 96Q171 101 213 96V141H127Z" fill={liquid}/>
          {after ? <>
            {Array.from({length:8},(_,i)=><circle key={i} cx={153+20*Math.sin(i*4)} cy={127-i*15} r={3+i%4} stroke={blue} fill="none"/>)}
            {line('M197 84V21l-6 8m6-8 6 8',teal,2)}{label(254,34,'CO₂ 逸出')}
          </> : [143,161,182,199].map(x=><g key={x}>{sphere(x,134,7,steel)}</g>)}
          {line('M87 47H252V150H87Z',teal,1.6,'5 4')}
          {label(170,230,'虚线内为称量对象')}
        </>
      case 'lime':
        return <>
          <path d="M116 43V163A52 52 0 0 0 220 163V43" fill={glass} stroke={steel} strokeWidth="2"/>
          <path d="M118 89H218V163A50 50 0 0 1 118 163Z" fill={liquid}/>
          {line('M51 22H161V164',steel,8)}{line('M51 22H161V164','#eef8fe',4)}
          {label(73,49,'CO₂')}
          {!after && <path d="M118 89H218V163A50 50 0 0 1 118 163Z" fill="white" opacity=".74"/>}
          {!after && Array.from({length:74},(_,i)=><circle key={i} cx={127+i*19%82} cy={98+i*13%92} r={1+i%3*.45} fill="#9eafba"/>)}
          {[149,128,109,90,72].map((y,i)=><circle key={y} cx={173+8*Math.sin(i*4)} cy={y} r={4+i%3} stroke={blue} fill="none"/>)}
          {line('M200 123H249',teal)}{label(277,114,after?'澄清':'浑浊')}
          {label(170,234,after?'看不到白色沉淀':'白色颗粒分散在液体里')}
        </>
      case 'fuel':
        return <>
          {label(170,31,'同一把尺 · 能量 / kJ')}
          {[100,80].map((total,i)=>{
            const y=60+i*67
            const useful=i?48:40
            return <g key={total}>
              {label(28,y+24,i?'乙':'甲')}
              <rect x="50" y={y} width={total*2.6} height="36" rx="5" fill={steel} opacity={after ? .14 : .32}/>
              <rect x="50" y={y} width={(after?useful:total)*2.6} height="36" rx="5" fill={after?blue:amber} opacity=".62"/>
              {label(102,y+24,after?useful+' kJ':total+' kJ')}
              {after && label(231,y+24,'其余 '+(total-useful))}
            </g>
          })}
          {line('M50 174V181H310V174')}
          {label(50,201,'0')}{label(180,201,'50')}{label(310,201,'100')}
          {label(170,228,after?'蓝色表示水吸收的热量':'橙色表示燃料完全燃烧的放热量')}
        </>
      case 'rust':
        return <>
          {[62,170,278].map((x,i)=><g key={i} transform={'translate('+x+' 0)'}>
            {label(0,25,['甲 · 干燥','乙 · 少氧','丙 · 潮湿'][i])}
            <path d="M-30 49V168A30 30 0 0 0 30 168V49" stroke={steel} strokeWidth="2" fill={glass}/>
            {i>0 && <path d={'M-28 '+(i===1?67:128)+'H28V168A28 28 0 0 1-28 168Z'} fill={liquid}/>}
            {i===0 && <>
              <rect x="-32" y="41" width="64" height="16" rx="5" fill="#ac8057"/>
              {[-14,0,14].map(x=><g key={x}>{sphere(x,180-Math.abs(x)/3,6,amber)}</g>)}
            </>}
            {i===1 && <rect x="-28" y="57" width="56" height="10" fill={amber} opacity=".75"/>}
            {line('M-34 49H34',steel,3)}
            <g transform={'rotate(16 0 '+(i===0?120:140)+') translate(0 '+(i===0?73:89)+')'}>
              <path d="M-12 0H12V6H5V90L0 101L-5 90V6H-12Z" fill={steel} stroke="#536a7a"/>
              {line('M-2 7V88','#dce8ec',2)}
              {after && i===2 && Array.from({length:26},(_,j)=>
                <circle key={j} cx={4*Math.sin(7*j)} cy={18+j*2.4} r={2+j%3} fill={j%2?'#b95425':'#884322'}/>)}
            </g>
            {label(0,222,after?['锈迹不明显','锈迹较少','有红棕色锈'][i]:['有干燥剂','上覆油层','水与空气'][i])}
          </g>)}
        </>
      case 'crystal':
        return <>
          {label(170,28,'每格代表 10 g · 按质量分格')}
          {Array.from({length:8},(_,i)=>{
            const solid=after && i>=6
            const x=43+i%4*65
            const y=49+Math.floor(i/4)*65+(solid?24:0)
            return <g key={i}>
              <rect x={x} y={y} width="58" height="56" rx="8" fill={i<5?blue:amber} opacity={solid ? .76 : .28}/>
              {solid && line('M'+(x+6)+' '+(y+7)+'h46l-10 7h-26Z','#996018')}
              {label(x+29,y+34,i<5?'水':solid?'晶体':'已溶')}
            </g>
          })}
          {label(170,225,after?'水量不变 · 分清晶体与母液':'水和已溶物质共同组成溶液')}
        </>
      case 'ions': {
        const ion = (x:number,y:number,value:string,color:string) => <g>
          <circle cx={x} cy={y} r="22" fill={color} opacity=".24" stroke={color} strokeWidth="2"/>
          {label(x,y+5,value)}
        </g>
        return after ? <>
          {label(170,27,'混合后 · 只画新生成的水')}
          {line('M27 49V193H313V49',steel,2)}
          {ion(62,82,'Na⁺',amber)}{ion(123,82,'Cl⁻',teal)}{ion(201,82,'Na⁺',amber)}{ion(270,82,'Cl⁻',teal)}
          {ion(62,153,'Cl⁻',teal)}{ion(270,153,'H⁺',red)}
          {label(129,158,'H₂O')}{label(200,158,'H₂O')}
          {label(170,222,'检查电荷 · 三份正电荷与三份负电荷')}
        </> : <>
          {label(100,28,'稀盐酸')}{label(257,28,'氢氧化钠溶液')}
          {line('M16 48V192H184V48M198 48V192H324V48',steel,2)}
          {[46,100,154].map(x=><g key={x}>{ion(x,83,'H⁺',red)}{ion(x,151,'Cl⁻',teal)}</g>)}
          {[232,290].map(x=><g key={x}>{ion(x,83,'OH⁻',blue)}{ion(x,151,'Na⁺',amber)}</g>)}
          {label(170,222,'每个圆代表一份离子 · 省略水分子')}
        </>
      }
      case 'residue':
        return <>
          {label(170,30,'每格 1 g · 只追踪原样品中的固体')}
          {Array.from({length:10},(_,i)=>{
            const x=30+i%5*56
            const y=58+Math.floor(i/5)*55
            return <g key={i}>
              <rect x={x} y={y} width="49" height="48" rx="8" fill={i===9?'#a86832':i===8?amber:blue} opacity=".38"/>
              {label(x+24,y+29,i===9?'泥沙':i===8?'杂质':'盐')}
            </g>
          })}
          {after ? <>
            {line('M25 53H309V110H250V166H25Z',teal,2)}
            {line('M277 168V191',amber,2)}
            {label(277,212,'留在滤纸')}{label(129,205,'随滤液通过')}
          </> : label(170,206,'盐和另一种可溶杂质都能溶于水')}
        </>
      case 'chains':
        return <>
          {label(170,28,after?'链与链之间有交联':'相邻长链没有交联')}
          {[63,116,169].map((y,i)=><g key={i}>
            {after && i<2 && [2+i,6+i,10+i].map(j=><g key={j}>
              {line('M'+(38+j*22)+' '+(y+(j%2?9:-9))+'v53',amber,5)}
            </g>)}
            {Array.from({length:13},(_,j)=><g key={j}>
              {j<12 && line('M'+(38+j*22)+' '+(y+(j%2?9:-9))+'l22 '+(j%2?-18:18),steel,4)}
              {sphere(38+j*22,y+(j%2?9:-9),7,i===1?blue:'#329d8e')}
            </g>)}
          </g>)}
          {after ? label(170,218,'橙色连接限制长链相对移动') : <>
            {line('M58 201h99l-6 -5m6 5-6 5M282 201h-99l6 -5m-6 5 6 5',teal,2)}
            {label(170,230,'软化后较易相对移动')}
          </>}
        </>
    }
  }
  return <svg viewBox="0 0 340 244" role="img" aria-labelledby={id+'title'} strokeLinecap="round" strokeLinejoin="round">
    <title id={id+'title'}>{sceneLabels[scene][after?1:0]}</title>
    <defs>
      <linearGradient id={id+'glass'}>
        <stop stopColor={steel} stopOpacity=".3"/><stop offset=".22" stopColor="white" stopOpacity=".5"/>
        <stop offset=".58" stopColor={steel} stopOpacity=".03"/><stop offset="1" stopColor={steel} stopOpacity=".33"/>
      </linearGradient>
      <linearGradient id={id+'water'} x2="0" y2="1">
        <stop stopColor="#64cfdd" stopOpacity=".36"/><stop offset="1" stopColor={blue} stopOpacity=".66"/>
      </linearGradient>
      <radialGradient id={id+'shine'} cx=".31" cy=".25" r=".77">
        <stop stopColor="white" stopOpacity=".82"/><stop offset=".48" stopColor="white" stopOpacity="0"/>
        <stop offset="1" stopColor="#152637" stopOpacity=".38"/>
      </radialGradient>
    </defs>
    {draw()}
  </svg>
}

const sceneLabels: Record<Scene,[string,string]> = {
  meniscus: ['视线与凹液面最低点等高', '俯视时近侧刻度交点高于液面最低点'],
  air: ['总容积 250 mL，已有 50 mL 水', '水位升至 90 mL，剩余气体 160 mL'],
  sodium: ['钠核电荷数 11，电子分层为 2、8、1', '钠离子核电荷数 11，电子分层为 2、8'],
  filter: ['玻璃棒引流，液面低于滤纸边缘，漏斗下端紧靠烧杯内壁', '泥沙截留，水和离子通过滤纸'],
  balance: ['初始示数 156.0 g', '二氧化碳逸出，示数 153.8 g'],
  lime: ['通气出现白色颗粒', '继续通气后又澄清'],
  fuel: ['甲放热 100 kJ，乙放热 80 kJ', '甲组水吸热 40 kJ，乙组水吸热 48 kJ'],
  rust: ['干燥空气、少氧水和普通水三组对照', '普通水组铁钉出现明显锈迹'],
  crystal: ['50 g 水和 30 g 已溶物质', '50 g 水、10 g 已溶物质和 20 g 晶体'],
  ions: ['盐酸中各有三份氢离子和氯离子，碱液中各有两份钠离子和氢氧根离子', '生成两份水，剩一份氢离子、两份钠离子和三份氯离子'],
  residue: ['8 g 盐、1 g 可溶杂质和 1 g 泥沙', '只有泥沙留在滤纸上'],
  chains: ['长链没有化学交联', '多处交联形成网络'],
}
