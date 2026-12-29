import {useState} from 'react'
import {fmt,Slider} from './Controls'
import {Investigation} from './Investigation'

export const gasPressure=(volume:number,portions:number)=>6000*portions/volume

export default function GasVolume(){
  const [volume,setVolume]=useState(60)
  const [n,setN]=useState(1)
  const pressure=gasPressure(volume,n)
  const top=212-volume*2
  const x=(v:number)=>184+v*2.6
  const y=(v:number)=>212-gasPressure(v,n)*.18
  return <Investigation id="gas-volume" title="恒温气体的压强与体积"
    headers={['体积','气体份数','绝对压强','压强与体积的乘积']}
    row={[volume+' mL',String(n),fmt(pressure)+' kPa',6000*n+' kPa·mL']}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 420 264" role="img" aria-label={volume+' 毫升气体，绝对压强 '+fmt(pressure)+' 千帕'}>
        <text x="24" y="26">恒温 · {n} 份气体</text>
        <rect x="22" y={top} width="112" height={212-top} fill="var(--instrument-glass)"/>
        <path d="M22 40V212H134V40" fill="none" stroke="currentColor" strokeWidth="3"/>
        <path d={'M78 34V'+top+' M24 '+(top-5)+'h108'} stroke="var(--instrument-edge)" strokeWidth="10"/>
        {Array.from({length:n*6},(_,i)=><circle key={i} cx={32+i%6*18} cy={top+(Math.floor(i/6)+.5)*volume*2/n} r="4" fill="var(--instrument-blue)"/>)}
        <text x="78" y="240" className="instrument-label">{volume} mL</text>
        <text x="179" y="25">压强 / kPa</text>
        <path d="M184 40V212H400" stroke="currentColor" strokeWidth="2" fill="none"/>
        {[300,600,900].map(p=><g key={p} transform={'translate(184 '+(212-p*.18)+')'}>
          <text x="-6" y="5" textAnchor="end">{p}</text>
          <path d="M0 0h208" stroke="currentColor" opacity=".2"/>
        </g>)}
        {[0,20,40,60,80].map(v=><text key={v} x={x(v)} y="232" textAnchor="middle">{v}</text>)}
        <text x="390" y="254" textAnchor="end">体积 / mL</text>
        <polyline points={Array.from({length:61},(_,i)=>x(i+20)+','+y(i+20)).join(' ')} stroke="var(--instrument-blue)" strokeWidth="3" fill="none"/>
        <path d={'M184 '+y(volume)+'H'+x(volume)+'V212'} stroke="currentColor" strokeDasharray="4 3" fill="none"/>
        <circle cx={x(volume)} cy={y(volume)} r="6" fill="var(--instrument-hot)"/>
      </svg>
      <p>每份含同样多的气体分子，图中用 6 个点代表一份。压缩同一份气体，分子数不变，单位时间内分子撞击单位面积器壁的次数增多。</p>
    </>}
    question="体积相同，为什么两次压强可能不同？"
    answer="还要看气体的量和温度。例如同为 60 mL，温度相同时，一份气体的压强为 100 kPa，两份为 200 kPa。只有固定气体的量和温度，才能用反比例关系预测压强。">
    <Slider label="气体体积" min={20} max={80} step={5} value={volume} change={setVolume} unit="mL"/>
    <Slider label="气体份数" min={1} max={3} value={n} change={setN}/>
    <div className="volume-actions">{[60,30].map(v=><button key={v} className="btn-outline" onClick={()=>setVolume(v)}>调到 {v} mL</button>)}</div>
    <p role="status">绝对压强约为 {fmt(pressure)} kPa，压强与体积的乘积为 {6000*n} kPa·mL。</p>
    <small>采用恒温理想气体模型，乘积用未舍入的数值计算。图中数据为教学设定，未采用波义耳的原始读数。</small>
  </Investigation>
}
