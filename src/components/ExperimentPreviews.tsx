import { labQuestion } from '../data/labQuestions'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { animationGuides } from '../data/animationGuides'
import { animationTopics } from '../data/animationTopics'
import { registry, type AnimationId } from './animations/registry'
import { subjects } from '../data/subjects'

export const experimentIds = Object.keys(registry) as AnimationId[]

export function ExperimentCards({ ids, search }: { ids: readonly AnimationId[]; search?: string }) {
  return <div className="subject-grid">
    {ids.map(id => <Link key={id} to={{ pathname: '/animations/' + id, search }} className={'subject-card ' + registry[id].subject}>
      <div className="card-top">
        <small>{subjects.find(s => s.id === registry[id].subject)?.name}{labQuestion(id) && ' · 可写实验报告'}</small>
        <h3>{animationTopics[id]}</h3>
        <p>{animationGuides[id].summary}</p>
      </div>
      <div className="card-bottom">开始实验 <ArrowRight size={16} aria-hidden="true"/></div>
    </Link>)}
  </div>
}

export function ExperimentPreviews() {
  const selected = subjects.flatMap(subject => experimentIds.filter(id => registry[id].subject === subject.id).slice(0, 1))
  return <section className="experiment-previews">
    <h2>精选互动实验</h2>
    <ExperimentCards ids={selected}/>
  </section>
}
