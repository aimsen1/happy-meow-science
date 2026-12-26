import { useId, useState } from 'react'
import { Check, ExternalLink } from 'lucide-react'
import { historyTaskKey } from '../lib/historyProgress'
import type { HistoryEvidenceTask, HistoryInquiry } from '../data/history/inquiryTypes'
import { ExerciseEvidenceView } from './ExerciseEvidenceView'
import { FormulaText } from './FormulaText'
import { Gw150914Comparison } from './Gw150914Comparison'
import { DeclinationComparison, FullereneMassComparison, GalileoObservationComparison } from './HistoryObservations'

function HistoryObservation({ observation }: { observation: HistoryEvidenceTask['observation'] }) {
  switch (observation.kind) {
    case 'declination': return <DeclinationComparison/>
    case 'gw150914': return <Gw150914Comparison/>
    case 'galileo-jupiter': return <GalileoObservationComparison/>
    case 'fullerene-mass': return <FullereneMassComparison/>
    default: return <ExerciseEvidenceView evidence={observation}/>
  }
}

interface Attempt {
  choice: number
  checked: boolean
}

export function HistoryInquiryPanel({ inquiry, storyId, passedTasks, onPass }: {
  inquiry: HistoryInquiry; storyId: string; passedTasks: readonly string[]; onPass: (taskId: string) => void
}) {
  const headingId = 'history-inquiry-' + storyId
  const answerGroup = useId()
  const hasPassed = (taskId: string) => passedTasks.includes(historyTaskKey(storyId, taskId))
  const [index, setIndex] = useState(() => Math.max(0, inquiry.tasks.findIndex(task => !hasPassed(task.id))))
  const [attempts, setAttempts] = useState<Partial<Record<string, Attempt>>>({})
  const completed = inquiry.tasks.filter(task => hasPassed(task.id)).length
  const task = inquiry.tasks[index]
  const attempt = attempts[task.id]
  const correct = attempt?.choice === task.answer

  return <section className="history-inquiry" aria-labelledby={headingId}>
    <h3 id={headingId} tabIndex={-1}>{inquiry.title}</h3>
    <p>{inquiry.introduction}</p>
    <div className="history-inquiry-stages" role="group" aria-label="证据对照">
      {inquiry.tasks.map(({ id, label }, step) => <button className="btn-outline" key={id} type="button"
        title={hasPassed(id) ? '已完成' : undefined} aria-pressed={index === step} onClick={() => setIndex(step)}>
        {hasPassed(id) && <Check size={15} aria-hidden="true"/>}{label}
      </button>)}
    </div>
    <div key={task.id} className="history-inquiry-observation">
      <HistoryObservation observation={task.observation}/>
    </div>
    <form onSubmit={event => {
      event.preventDefault()
      if (!attempt) return
      setAttempts(previous => ({ ...previous, [task.id]: { ...attempt, checked: true } }))
      if (correct) onPass(task.id)
    }}>
      <fieldset className="choices history-inquiry-choices">
        <legend><FormulaText>{task.prompt}</FormulaText></legend>
        {task.choices.map((choice, position) => <label key={choice}>
          <input type="radio" name={answerGroup} checked={attempt?.choice === position}
            onChange={() => setAttempts(previous => ({ ...previous, [task.id]: { choice: position, checked: false } }))}/>
          <span><FormulaText>{choice}</FormulaText></span>
        </label>)}
      </fieldset>
      <div className="history-inquiry-actions">
        <button className="btn-outline" type="submit" disabled={!attempt || attempt.checked}>核对判断</button>
        {completed > 0 && <span>已完成 {completed} / {inquiry.tasks.length} 项</span>}
      </div>
      <div role="status">
        {attempt?.checked && <p className="history-inquiry-feedback" data-correct={correct}>
          <strong>{correct ? '判断正确。' : '再看一眼证据。'}</strong>
          <FormulaText>{task.feedback[attempt.choice]}</FormulaText>
        </p>}
      </div>
    </form>
    <a className="history-source text-link" href={inquiry.source[1]} target="_blank" rel="noreferrer">
      <ExternalLink size={15} aria-hidden="true"/>{inquiry.source[0]}
    </a>
  </section>
}
