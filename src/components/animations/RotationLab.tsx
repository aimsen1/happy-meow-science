import { useState } from 'react'
import { fmt, Slider, useTimeline } from './Controls'

type Point = [number,number]
const shape:Point[] = [[1,1],[4,1],[1,3]]
const centers:Point[] = [[0,0],[1,1],[2,0]]

export function rotatePoint([x,y]:Point,[cx,cy]:Point,degrees:number):Point {
  const a=degrees*Math.PI/180
  const c=Math.cos(a),s=Math.sin(a)
  return [cx+(x-cx)*c-(y-cy)*s,cy+(x-cx)*s+(y-cy)*c]
}

const coordinate = ([x,y]:Point)=>'('+fmt(x)+'，'+fmt(y)+')'
const pixel = ([x,y]:Point)=>[180+22*x,150-22*y]
const polygon = (points:Point[])=>points.map(point=>pixel(point).join(',')).join(' ')

export default function RotationLab(){
  const time=useTimeline(8000)
  const [center,setCenter]=useState(0)
  const [clockwise,turn]=useState(false)
  const [trail,trace]=useState(true)
  const [log,save]=useState<string[]>([])
  const degrees=Math.round(time.progress*360)
  const angle=clockwise?-degrees:degrees
  const direction=clockwise?'顺时针':'逆时针'
  const origin=centers[center]
  const [cx,cy]=pixel(origin)
  const moved=shape.map(point=>rotatePoint(point,origin,angle))
  const centroid=pixel(rotatePoint([2,5/3],origin,angle))
  const [bx,by]=pixel(moved[1])
  const [x0,y0]=pixel(shape[1])
  const radius=Math.hypot(bx-cx,by-cy)
  const info='绕 '+coordinate(origin)+' '+direction+' '+degrees+'°，B′ 为 '+coordinate(moved[1])
  const arc='M'+x0+' '+y0+' A'+radius+' '+radius+' 0 '+Number(degrees>180)+' '+Number(clockwise)+' '+bx+' '+by
  function setAngle(n:number){time.seek(n/360)}
  return <>
    <div className="lab-switch" role="group" aria-label="旋转中心">
      {centers.map((p,i)=><button key={i} aria-pressed={center===i} onClick={()=>setCenter(i)}>中心 {coordinate(p)}</button>)}
    </div>
    <svg className="lab-canvas" viewBox="0 0 360 304" role="img" aria-label={info}>
      {Array.from({length:13},(_,i)=>i-6).map(i=><g key={i}>
        <path className={i===0?'axis':'gridline'} d={'M'+(180+22*i)+' 18v264M48 '+(150-22*i)+'h264'}/>
        {i!==0&&i%2===0&&<><text x={180+22*i} y="298" textAnchor="middle">{i}</text>
          <text x="39" y={155-22*i} textAnchor="end">{i}</text></>}
      </g>)}
      <text x="322" y="154">x</text><text x="189" y="14">y</text>
      <polygon points={polygon(shape)} fill="var(--blue)" fillOpacity=".13" stroke="var(--blue)" strokeDasharray="5 3" strokeWidth="2"/>
      {trail && <>
        <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--muted)" strokeDasharray="2 5"/>
        {degrees===360 ? <circle cx={cx} cy={cy} r={radius} fill="none" stroke="var(--orange)" strokeWidth="2"/> :
          degrees>0 && <path d={arc} fill="none" stroke="var(--orange)" strokeWidth="2"/>}
        <path d={'M'+x0+' '+y0+'L'+cx+' '+cy+' '+bx+' '+by} stroke="var(--orange)" fill="none"/>
      </>}
      <polygon points={polygon(moved)} fill="var(--green)" fillOpacity=".24" stroke="var(--green)" strokeWidth="2.5"/>
      {moved.map((p,i)=>{
        const [x,y]=pixel(p)
        const dx=x-centroid[0]
        const dy=y-centroid[1]
        return <g key={i}><circle cx={x} cy={y} r="3.5" fill="var(--green)"/>
          <text x={x+Math.sign(dx)*11} y={y+(dy<0?-8:17)} textAnchor="middle" className="label-halo">{'ABC'[i]}′</text></g>
      })}
      <circle cx={cx} cy={cy} r="6" fill="none" stroke="var(--orange)" strokeWidth="3"/>
    </svg>
    <div className="lab-controls">
      <button className="btn-fill" onClick={()=>time.toggle()}>{time.playing?'暂停旋转':degrees===360?'重新旋转':'播放旋转'}</button>
      <Slider label="旋转角" min={0} max={360} value={degrees} unit="°" change={setAngle}/>
      <button className="btn-outline" onClick={()=>turn(!clockwise)}>方向 · {direction}</button>
    </div>
    <div className="lab-switch">
      {[0,90,180,270,360].map(n=><button key={n} aria-pressed={degrees===n} onClick={()=>setAngle(n)}>{n}°</button>)}
      <label><input type="checkbox" checked={trail} onChange={()=>trace(!trail)}/> 显示 B 的轨迹</label>
    </div>
    <div className="lab-readout">{moved.map((p,i)=><div key={i}><b>{'ABC'[i]} {coordinate(shape[i])}</b>→ {coordinate(p)}</div>)}</div>
    <div className="lab-result">
      <b>旋转中心到 B 和 B′ 的距离都约为 {fmt(radius/22)}</b>
      <p>虚线三角形是原图，实线三角形是旋转后的图。每小格长 1，坐标最多保留两位小数。橙色圆环标记旋转中心。</p>
      <button className="btn-outline" disabled={time.playing||log.includes(info)} onClick={()=>save([info,...log].slice(0,5))}>记录 B′ 坐标</button>
      {log.length>0 && <><ol>{log.map(item=><li key={item}>{item}</li>)}</ol><button className="text-link" onClick={()=>save([])}>清空坐标记录</button></>}
      <details><summary>换中心后，转半周还可以直接变号吗？</summary>
        <p>转半周后，中心是每一对对应点连线的中点。以 (2，0) 为中心，B(4，1) 变到 (0，−1)。只有绕原点转半周才可直接把两个坐标都变号。</p>
      </details>
    </div>
  </>
}
