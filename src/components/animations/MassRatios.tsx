import { useState } from 'react'
import { Slider } from './Controls'
import { Investigation } from './Investigation'

export function oxygenRatio(a:number,b:number) {
  let m=a,n=2*b
  while(n) [m,n]=[n,m%n]
  return a/m+'∶'+2*b/m
}

export default function MassRatios(){
  const [a,A] = useState(2), [b,B] = useState(1)
  return <Investigation id="mass-ratios" title="两份样品的元素相对质量"
    headers={['CO 分子数','CO₂ 分子数','碳质量比','原样氧质量比','等碳后氧质量比']}
    row={[String(a),String(b),12*a+'∶'+12*b,oxygenRatio(a,b),'1∶2']}
    scene={<>
      <svg className="measurement-scene" viewBox="0 0 420 280" role="img" aria-label={a+' 个一氧化碳分子与 '+b+' 个二氧化碳分子'}>
        {[a,b].map((count,i)=><g key={i} transform={'translate('+210*i+' 0)'}>
          <text className="instrument-label" x="105" y="25">{count} 个 {i?'CO₂':'CO'} 分子</text>
          {Array.from({length:count},(_,j)=><g key={j} transform={`translate(${57+96*(j%2)-(i?0:13)} ${59+45*Math.floor(j/2)})`}>
            {(i?[-26,0,26]:[0,26]).map(offset=><g key={offset}>
              <circle cx={offset} r="13" fill={offset?'#a64b30':'#23414a'}/>
              <text className="instrument-label" style={{fill:'white'}} x={offset} y="5">{offset?'O':'C'}</text>
            </g>)}
          </g>)}
          <text x="14" y="197">碳</text><rect x="42" y="184" width={count*6} height="14" fill="var(--instrument-blue)"/>
          <text x={49+count*6} y="197">{count*12}</text>
          <text x="14" y="225">氧</text><rect x="42" y="212" width={count*8*(1+i)} height="14" fill="var(--instrument-hot)"/>
          <text x={49+count*8*(1+i)} y="225">{count*16*(1+i)}</text>
          <text x="105" className="instrument-label" y="263">每 12 份碳配 {16*(i+1)} 份氧</text>
        </g>)}
        <path d="M210 8V272" className="measurement-dash"/>
      </svg>
      <p>取碳、氧的相对原子质量分别为 12、16。条形长度表示相对质量，所有比值都按 CO 在前、CO₂ 在后排列。</p>
    </>}
    question="两份样品含氧一样多，能说明组成相同吗？"
    answer="2 个 CO 和 1 个 CO₂ 都有 2 个氧原子，碳原子数却是 2 和 1。把第一份的碳和氧同时除以 2，再比较氧就得到 16∶32＝1∶2。这里用现代分子模型解释倍比关系，单凭这个比值还不能唯一确定两种分子式。">
    <Slider label="CO 分子数" value={a} min={1} max={6} change={A}/>
    <Slider label="CO₂ 分子数" value={b} min={1} max={6} change={B}/>
    <div className="volume-actions measurement-toolbar">
      <button className="btn-outline" onClick={()=>B(a)}>配成等碳</button>
      <button className="btn-outline" onClick={()=>{A(2);B(1)}}>氧一样多</button>
    </div>
    <p>每份都折算到 12 份碳。CO 中的氧为 {16*a}÷{a}＝16 份，CO₂ 中的氧为 {32*b}÷{b}＝32 份。</p>
  </Investigation>
}
