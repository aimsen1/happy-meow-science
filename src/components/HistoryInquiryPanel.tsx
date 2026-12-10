import { useId, useState } from 'react'
import { ExternalLink } from 'lucide-react'
import type { HistoryInquiry } from '../data/history/inquiryTypes'
import { ExerciseEvidenceView } from './ExerciseEvidenceView'
import { FormulaText } from './FormulaText'
import { Gw150914Comparison } from './Gw150914Comparison'

interface Attempt {
  choice: number
  checked: boolean
}

export function HistoryInquiryPanel({ inquiry, storyId }: { inquiry: HistoryInquiry; storyId: string }) {
  const headingId = 'history-inquiry-' + storyId
  const answerGroup = useId()
  const [index, setIndex] = useState(0)
  const [attempts, setAttempts] = useState<Partial<Record<number, Attempt>>>({})
  const [solved, setSolved] = useState<number[]>([])
  const task = inquiry.tasks[index]
  const attempt = attempts[index]
  const correct = attempt?.choice === task.answer

  return <section className="history-inquiry" aria-labelledby={headingId}>
    <h3 id={headingId} tabIndex={-1}>{inquiry.title}</h3>
    <p>{inquiry.introduction}</p>
    <div className="history-inquiry-stages" role="group" aria-label="证据对照">
      {inquiry.tasks.map(({ label }, step) => <button className="btn-outline" key={label} type="button"
        aria-pressed={index === step} onClick={() => setIndex(step)}>{label}</button>)}
    </div>
    <div key={task.label} className="history-inquiry-observation">
      {task.observation.kind === 'gw150914'
        ? <Gw150914Comparison/>
        : <ExerciseEvidenceView evidence={task.observation}/>}
    </div>
    <form onSubmit={event => {
      event.preventDefault()
      if (!attempt) return
      setAttempts(previous => ({ ...previous, [index]: { ...attempt, checked: true } }))
      if (correct) setSolved(previous => previous.includes(index) ? previous : [...previous, index])
    }}>
      <fieldset className="choices history-inquiry-choices">
        <legend><FormulaText>{task.prompt}</FormulaText></legend>
        {task.choices.map((choice, position) => <label key={choice}>
          <input type="radio" name={answerGroup} checked={attempt?.choice === position}
            onChange={() => setAttempts(previous => ({ ...previous, [index]: { choice: position, checked: false } }))}/>
          <span><FormulaText>{choice}</FormulaText></span>
        </label>)}
      </fieldset>
      <div className="history-inquiry-actions">
        <button className="btn-outline" type="submit" disabled={!attempt || attempt.checked}>核对判断</button>
        {solved.length > 0 && <span>已完成 {solved.length} / {inquiry.tasks.length} 项</span>}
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
