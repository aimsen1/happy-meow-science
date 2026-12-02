import { ArrowRight, Atom, BookOpen, FlaskConical, FlaskRound, ListChecks, PlaySquare, TestTubes } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { chemistryLessonPath, chemistryResourcePath, chemistryResources, chemistryRoot, type ChemistryResource } from '../data/chemistry/resourceLinks'
import './chemistryResources.css'

const icons = {videos:PlaySquare,lab:FlaskConical,equations:ListChecks,substances:FlaskRound,periodic:Atom,equipment:TestTubes}

export function ChemistryResourceLinks() {
  return <section className="chem-resource chem-tools">
    <h2>化学实验与速查</h2>
    <div className="chem-tool-grid">{chemistryResources.map(([id,title,description])=>{
      const Icon=icons[id]
      return <Link className="book-volume" key={id} to={chemistryResourcePath(id)}>
        <Icon size={21} aria-hidden="true"/><span><strong>{title}</strong><small>{description}</small></span>
        <ArrowRight size={16} aria-hidden="true"/>
      </Link>
    })}</div>
  </section>
}

export function ChemistryResourceFrame({ resource, children }: { resource: ChemistryResource; children:ReactNode }) {
  const [,title,description]=chemistryResources.find(row=>row[0]===resource)!
  return <section className="chem-resource">
    <Link className="text-link" to={chemistryRoot}>返回化学教材</Link>
    <h1>{title}</h1>
    <p className="chem-intro">{description}</p>
    <nav className="chem-resource-nav" aria-label="化学实验与速查">
      {chemistryResources.map(([id,label])=><NavLink className="btn-outline" key={id} to={chemistryResourcePath(id)}>{label}</NavLink>)}
    </nav>
    {children}
  </section>
}

export function ChemLessonLink({ lesson, label='回到对应课时' }: { lesson:readonly [number,number]; label?:string }) {
  return <Link className="chem-lesson-link text-link" to={chemistryLessonPath(...lesson)}>
    <BookOpen size={15} aria-hidden="true"/>{label}
  </Link>
}

const normalize = (value:string) => value.normalize('NFKC').toLowerCase().replace(/\s/g,'')
export function matchesChem(query:string, ...values:string[]) {
  const expected=normalize(query)
  return !expected||values.some(value=>normalize(value).includes(expected))
}
