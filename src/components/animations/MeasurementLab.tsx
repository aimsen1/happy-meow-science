import { LabNotes } from './LabNotes'
import type { NoteId } from '../../data/labQuestions'
import type { ReactNode } from 'react'
import './measurementLabs.css'

export function LabReadings({ entries }: { entries: [string, ReactNode][] }) {
  return <dl className="measurement-readings">{entries.map(([name, value]) =>
    <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
}

export function LabLog({ id, caption, headers, rows }: { id: NoteId; caption: string; headers: string[]; rows: string[][] }) {
  if (!rows.length) return null
  return <><div className="exercise-table" role="region" aria-label={caption} tabIndex={0}>
    <table>
      <caption>{caption}</caption>
      <thead><tr>{headers.map(title => <th scope="col" key={title}>{title}</th>)}</tr></thead>
      <tbody>{rows.map((row, index) => <tr key={index}>{row.map((value, column) =>
        <td key={column}>{value}</td>)}</tr>)}</tbody>
    </table>
  </div><LabNotes id={id} rows={rows} headers={headers}/></>
}
