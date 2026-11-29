import { Link } from 'react-router-dom'
import { animationTopics } from '../data/animationTopics'
import { registry, type AnimationId } from './animations/registry'
import { subjects } from '../data/subjects'

export function ExperimentPreviews({ all = false }: { all?: boolean }) {
  const ids = Object.keys(registry) as AnimationId[]
  const selected = all ? ids : subjects.flatMap(s => ids.filter(id=>registry[id].subject===s.id).slice(0,1))
  return <section className="experiment-previews"><h2>{all?'全部互动实验':'精选互动实验'}</h2><div className="subject-grid">
    {selected.map(id => <Link key={id} to={'/animations/'+id} className={'subject-card ' + registry[id].subject}>
      <div className="card-top"><small>{subjects.find(s=>s.id===registry[id].subject)?.name}</small><h3>{animationTopics[id]}</h3></div>
      <div className="card-bottom">开始实验</div></Link>)}
  </div></section>
}
