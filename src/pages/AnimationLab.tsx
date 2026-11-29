import { Link,useParams } from 'react-router-dom'
import { ExperimentPreviews } from '../components/ExperimentPreviews'
import { Experiment } from '../components/animations/Experiment'
import { isAnimation } from '../components/animations/registry'
import { catalog } from '../lib/catalog'
import { NotFound } from './NotFound'

export function AnimationLab(){
  const {animationId}=useParams()
  if(animationId && !isAnimation(animationId))return <NotFound/>
  const row=catalog.find(row=>row.section.animationIds.includes(animationId??''))
  return <div className="lab-page"><h1>动画实验室</h1>
    {animationId&&isAnimation(animationId)?<><div className="lab-links"><Link to="/animations">全部实验</Link>
      {row&&<Link to={row.path+'&tab=animations'}>{row.label} · 本节动画</Link>}</div><Experiment key={animationId} id={animationId}/></>
      : <ExperimentPreviews all/>}</div>
}
