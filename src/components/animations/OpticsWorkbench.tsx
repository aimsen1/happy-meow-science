import { useState } from 'react'
import { OpticalRail,defaultOpticalSetup } from './OpticalRail'
import { OpticalInterface,defaultAngleSetup } from './OpticalInterface'
import './workbenches.css'

const modes=[['lens','透镜成像'],['mirror','平面镜反射'],['surface','介质界面折射']] as const

export function OpticsWorkbench() {
  const [mode,setMode]=useState<typeof modes[number][0]>('lens')
  const [setup,setSetup]=useState(defaultOpticalSetup)
  const [mirror,setMirror]=useState(defaultAngleSetup)
  const [surface,setSurface]=useState(defaultAngleSetup)
  const [lensRecords,setLensRecords]=useState<string[][]>([])
  const [mirrorRecords,setMirrorRecords]=useState<string[][]>([])
  const [surfaceRecords,setSurfaceRecords]=useState<string[][]>([])
  return <div className="workbench optics-workbench">
    <div className="lab-switch bench-mode bench-optical-modes" role="group" aria-label="光路实验类型">
      {modes.map(([id,name])=><button type="button" key={id} aria-pressed={mode===id} onClick={()=>setMode(id)}>{name}</button>)}
    </div>
    {mode==='lens'?<OpticalRail setup={setup} setSetup={setSetup} records={lensRecords} setRecords={setLensRecords}/>
      :mode==='mirror'?<OpticalInterface key="mirror" mirror setup={mirror} setSetup={setMirror} records={mirrorRecords} setRecords={setMirrorRecords}/>
        :<OpticalInterface key="surface" mirror={false} setup={surface} setSetup={setSurface} records={surfaceRecords} setRecords={setSurfaceRecords}/>}
  </div>
}
