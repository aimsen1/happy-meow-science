import { useState } from 'react'
import { matchingStacks,projectionKey,views } from '../../lib/blockViews'

export function BlockPuzzle({heights,apply}:{heights:number[];apply:(next:number[])=>void}){
  const [includeTop,toggle]=useState(true)
  return <details className="block-puzzle">
    <summary>只看轮廓，最少和最多能搭几块？</summary>
    <p>底面是 2×2 方格，每格可堆 0 到 3 层，不能悬空。上图的搭法只是一个例子。下方只用选定的视图作条件。</p>
    <label><input type="checkbox" checked={includeTop} onChange={e=>toggle(e.target.checked)}/> 加入普通俯视图（只看占位）</label>
    <PuzzleTask key={projectionKey(heights,includeTop)} heights={heights} includeTop={includeTop} apply={apply}/>
  </details>
}

function PuzzleTask({heights,includeTop,apply}:{heights:number[];includeTop:boolean;apply:(next:number[])=>void}){
  const [low,setLow]=useState(''),[high,setHigh]=useState('')
  const [submitted,submit]=useState(false)
  const [show,reveal]=useState(false)
  const {front,side}=views(heights)
  const options=matchingStacks(heights,includeTop)
  const first=options[0],last=options[options.length-1]
  const min=views(first).total,max=views(last).total
  const totals=[...new Set(options.map(h=>views(h).total))]
  const valid=[low,high].every(s=>/^\d+$/.test(s)&&Number(s)<=12)
  const correct=valid&&Number(low)===min&&Number(high)===max
  const clue=!valid?'请分别填入 0 到 12 之间的整数。':
    Number(low)>Number(high)?'最少块数不应大于最多块数。':
    correct?'两个极值都正确。':
    Number(low)!==min?'先检查最少块数。试着让同一摞同时满足主视和左视的高度要求。':
    '最少块数正确。再看每一格最多能放几层，注意它同时受所在行和列限制。'
  return <>
    <p><b>主视从左到右</b>　{front.join('、')}　<b>左视从后到前</b>　{side.join('、')}</p>
    {includeTop && <p>后排　{heights.slice(2).map(n=>n?'有':'空').join('、')}　前排　{heights.slice(0,2).map(n=>n?'有':'空').join('、')}</p>}
    <form className="phys-links" onSubmit={e=>{e.preventDefault();submit(true);if(correct) reveal(true)}}>
      <label>最少块数 <input inputMode="numeric" value={low} maxLength={2} onChange={e=>{setLow(e.target.value.normalize('NFKC'));submit(false)}}/></label>
      <label>最多块数 <input inputMode="numeric" value={high} maxLength={2} onChange={e=>{setHigh(e.target.value.normalize('NFKC'));submit(false)}}/></label>
      <button className="btn-fill" type="submit">核对范围</button>
    </form>
    <p role="status">{submitted&&clue}</p>
    {!show?<button type="button" className="text-link" onClick={()=>reveal(true)}>查看所有可能的块数</button>:<>
      <p>四格各有 4 种高度，逐一核对 4⁴＝256 种摆法，共有 {options.length} 种符合。可能的总块数为 {totals.join('、')}。</p>
      <p>每一摞的高度不能超过对应主视和左视高度中较小的一个。求最少时，在满足每行每列最高点的前提下尽量降低其他摞。{includeTop?'俯视图中有积木的位置至少保留一块。':'不限制俯视图时，允许把一摞降到零。'}</p>
      <div className="phys-links">
        <button className="btn-outline" onClick={()=>apply(first)}>搭出最少的 {min} 块</button>
        {min!==max && <button className="btn-outline" onClick={()=>apply(last)}>搭出最多的 {max} 块</button>}
      </div>
      <small>上图会切换到相应摆法。改变视图条件后可以重新作答。</small>
    </>}
  </>
}
