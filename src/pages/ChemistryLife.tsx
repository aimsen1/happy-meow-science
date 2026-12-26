import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { PhotoFigure } from '../components/PhotoFigure'
import { chemistryGallery } from '../data/chemistry/gallery'
import { chemistryLifeCases, lifeTopics, type ChemistryLifeCase, type LifeTopic } from '../data/chemistry/lifeCases'
import { chemistryResourcePath } from '../data/chemistry/resourceLinks'
import { ChemLessonLink } from './ChemistryResourceFrame'

function PortionCalculator() {
  const [portion,setPortion]=useState(25)
  return <div className="chem-life-calculator">
    <label>你吃了多少克？<input type="range" min="10" max="100" step="5" value={portion}
      onChange={event=>setPortion(Number(event.target.value))}/></label>
    <output>吃 {portion} g · 摄入钠 <strong>{360*portion/100} mg</strong></output>
  </div>
}

function LifeStory({story}:{story:ChemistryLifeCase}) {
  const [selected,setSelected]=useState<number>()
  const photo=chemistryGallery[story.photo]
  const [resource,query,label]=story.resource
  return <article className="book-volume chem-life-card">
    <h2>{story.title}</h2>
    <div className="chem-life-story">
      <div className="chem-life-photo"><PhotoFigure photo={photo}/></div>
      <div>
        <p className="chem-life-scene">{story.scene}</p>
        <dl className="chem-life-clues">
          {['看图找线索','化学怎么解释','把它用到生活里'].map((step,index)=><div key={step}><dt>{step}</dt><dd>{story.clues[index]}</dd></div>)}
        </dl>
        {story.id==='snacks'&&<PortionCalculator/>}
      </div>
    </div>
    <div className="chem-life-question">
      <p><strong>{story.question}</strong></p>
      <div role="group" aria-label={story.question} className="chem-life-options">{story.options.map((option,index)=>
        <button type="button" className="btn-outline" key={option} aria-pressed={selected===index} onClick={()=>setSelected(index)}>{option}</button>)}</div>
      {selected!==undefined&&<p role="status"><strong>{selected===story.correct?'答对了。':'换个角度想。'}</strong>{story.answer}</p>}
    </div>
    <div className="volume-actions">
      <ChemLessonLink lesson={story.lesson}/>
      <Link className="btn-outline" to={chemistryResourcePath(resource)+'?'+query}>{label}</Link>
    </div>
    {story.source&&<p className="chemistry-source"><a className="text-link" href={story.source.url} target="_blank" rel="noreferrer">{story.source.label}</a></p>}
  </article>
}

export function ChemistryLife() {
  const [params,setParams]=useSearchParams()
  const selectedCase=chemistryLifeCases.find(item=>item.id===params.get('case'))
  const [topic,setTopic]=useState<LifeTopic|'全部'>('全部')
  if (selectedCase) return <>
      <button className="btn-outline" type="button" onClick={()=>setParams({})}>查看全部生活案例</button>
      <LifeStory key={selectedCase.id} story={selectedCase}/>
  </>
  return <>
    <div className="chem-life-filters" role="group" aria-label="筛选生活场景">
      {(['全部',...lifeTopics] as const).map(item=><button key={item} className="btn-outline" type="button" aria-pressed={topic===item} onClick={()=>setTopic(item)}>{item}</button>)}
    </div>
    <div className="chem-life-stories">{chemistryLifeCases.filter(story=>topic==='全部'||story.topic===topic).map(story=><LifeStory key={story.id} story={story}/>)}</div>
  </>
}
