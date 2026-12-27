import { useState } from 'react'
import { FormulaText } from '../FormulaText'
import { Slider } from './Controls'

interface Substance { formula:string; atoms:Record<string,number> }
interface Reaction {
  name:string
  left:Substance[]
  right:Substance[]
  condition:string
  hint:string
}
const water={formula:'H2O',atoms:{H:2,O:1}}
const oxygen={formula:'O2',atoms:{O:2}}
export const reactions:Reaction[]=[
  {name:'水的分解',left:[water],right:[{formula:'H2',atoms:{H:2}},oxygen],
    condition:'通电',hint:'右侧每个氧分子含两个氧原子，先让左侧水分子数成为偶数。'},
  {name:'铁与氧气',left:[{formula:'Fe',atoms:{Fe:1}},oxygen],right:[{formula:'Fe3O4',atoms:{Fe:3,O:4}}],
    condition:'点燃',hint:'以 1 个四氧化三铁的化学式单位为基准。右侧有 4 个氧原子，需要几个氧分子？'},
  {name:'过氧化氢分解',left:[{formula:'H2O2',atoms:{H:2,O:2}}],right:[water,oxygen],
    condition:'以二氧化锰为催化剂',hint:'先让过氧化氢和水的系数相等。每一个过氧化氢分子比水分子多一个氧原子。'},
  {name:'甲烷完全燃烧',left:[{formula:'CH4',atoms:{C:1,H:4}},oxygen],right:[{formula:'CO2',atoms:{C:1,O:2}},water],
    condition:'点燃，氧气充足',hint:'先用碳和氢确定二氧化碳与水的比例，最后合计两种生成物中的氧原子。'},
  {name:'铝与氧气',left:[{formula:'Al',atoms:{Al:1}},oxygen],right:[{formula:'Al2O3',atoms:{Al:2,O:3}}],
    condition:'点燃',hint:'氧原子数既是 2 的倍数，又是 3 的倍数。先尝试最小公倍数 6。'},
]

function gcd(a:number,b:number):number { return b ? gcd(b,a%b) : a }
export function atomLedger(reaction:Reaction,coefficients:number[]){
  const species=[...reaction.left,...reaction.right]
  const elements=[...new Set(species.flatMap(item=>Object.keys(item.atoms)))]
  const rows=elements.map(symbol=>{
    const total=(side:Substance[],start:number)=>side.reduce((sum,item,i)=>sum+coefficients[start+i]*(item.atoms[symbol]??0),0)
    return {symbol,left:total(reaction.left,0),right:total(reaction.right,reaction.left.length)}
  })
  const balanced=rows.every(row=>row.left===row.right)
  return {rows,balanced,factor:coefficients.reduce(gcd)}
}

const labels:Record<string,string>={H:'氢',O:'氧',Fe:'铁',C:'碳',Al:'铝'}
const chem=(formula:string)=>'$\\ce{'+formula+'}$'
function Ledger({reaction}:{reaction:Reaction}){
  const species=[...reaction.left,...reaction.right]
  const initial=species.map(()=>1)
  const [coefficients,set]=useState(initial)
  const [hint,show]=useState(false)
  const {rows,balanced,factor}=atomLedger(reaction,coefficients)
  const maximum=Math.max(...rows.flatMap(r=>[r.left,r.right]))
  const equation=(side:Substance[],offset:number)=>side.map(({formula},i)=>{
    const n=coefficients[i+offset]
    return (n===1?'':n+' ')+formula
  }).join(' + ')
  const complete=balanced && factor===1
  const first=rows.find(r=>r.left!==r.right)
  return <>
    <div className="lab-result">
      <b>{balanced?'已配平':'待配平'} · {reaction.condition}</b>
      <p style={{fontSize:'1.12em'}}><FormulaText>{chem(equation(reaction.left,0))}</FormulaText>
        {balanced?' → ':' ⟶？ '}<FormulaText>{chem(equation(reaction.right,reaction.left.length))}</FormulaText></p>
      <p>只改化学式前面的系数。下标决定物质组成，不能用来凑数。</p>
    </div>
    <svg className="lab-canvas" viewBox={'0 0 390 '+(58+rows.length*54)} role="img"
      aria-label={rows.map(r=>labels[r.symbol]+'原子左边 '+r.left+'，右边 '+r.right).join('；')}>
      <text x="85" y="26" textAnchor="middle">反应物</text>
      <text x="195" y="26" textAnchor="middle">元素</text>
      <text x="305" y="26" textAnchor="middle">生成物</text>
      {rows.map(({symbol,left,right},i)=><g key={symbol} transform={'translate(0 '+(60+54*i)+')'}>
        <rect x="36" y="-10" width="120" height="20" rx="4" fill="var(--border)"/>
        <rect x="234" y="-10" width="120" height="20" rx="4" fill="var(--border)"/>
        <rect x={156-left/maximum*120} y="-10" width={left/maximum*120} height="20" rx="4" fill="var(--blue)"/>
        <rect x="234" y="-10" width={right/maximum*120} height="20" rx="4" fill="var(--green)"/>
        <text textAnchor="middle" x="18" y="5">{left}</text>
        <text textAnchor="middle" x="372" y="5">{right}</text>
        <text textAnchor="middle" x="195" y="4">{labels[symbol]} {symbol}</text>
        <text textAnchor="middle" x="195" y="24">{left===right?'相等':left>right?'左多 '+(left-right):'右多 '+(right-left)}</text>
      </g>)}
    </svg>
    <div className="lab-controls">{species.map(({formula},i)=>
      <Slider key={formula} label={formula+' 系数'} min={1} max={8} value={coefficients[i]}
        change={n=>set(coefficients.map((v,j)=>j===i?n:v))}/>)}</div>
    <div className="lab-result" role="status">
      {first?'再看'+labels[first.symbol]+'原子。左边有 '+first.left+' 个，右边有 '+first.right+' 个。':
        complete?'配平成功！每种原子的数目都相等，系数已是最简整数比。':'两侧原子数相等。所有系数都能除以 '+factor+'，试着化成最简整数比。'}
    </div>
    <div className="lab-switch">
      <button onClick={()=>{set(initial);show(false)}}>系数复位</button>
      <button aria-expanded={hint} onClick={()=>show(!hint)}>{hint?'收起配平提示':'给一点配平提示'}</button>
      {balanced && !complete && <button onClick={()=>set(coefficients.map(n=>n/factor))}>约成最简整数比</button>}
      {complete && <button onClick={()=>set(coefficients.map(n=>2*n))}>把系数都翻倍</button>}
    </div>
    {hint && <p className="lab-result">{reaction.hint}</p>}
    <details className="lab-result"><summary>系数和下标相乘，为什么还要相加？</summary>
      <p>以氧为例，先在同一侧把每个含氧化学式的系数乘以其中氧原子的个数，再把结果相加。比如 1 份二氧化碳和 2 份水共含 1×2＋2×1＝4 份氧原子。</p>
      <p>这里只练习已知反应的原子计数，反应条件列在式子上方。配平本身无法证明一个反应一定发生。</p>
    </details>
  </>
}

export default function BalanceLab(){
  const [index,select]=useState(0)
  return <>
    <div className="lab-switch" role="group" aria-label="选择配平任务">{reactions.map((reaction,i)=>
      <button key={reaction.name} aria-pressed={i===index} onClick={()=>select(i)}>{reaction.name}</button>)}</div>
    <Ledger key={index} reaction={reactions[index]}/>
  </>
}
