import { ClipboardList, Trash2 } from 'lucide-react'

export function BenchRecords({ headers, rows, onRecord, onClear }: {
  headers: string[]; rows: string[][]; onRecord: () => void; onClear: () => void
}) {
  return <section className="bench-records" aria-label="本次实验记录">
    <div className="bench-records-heading">
      <h3><ClipboardList size={17} aria-hidden="true" />本次实验记录</h3>
      <div className="bench-toolbar">
        <button type="button" className="btn-outline" onClick={onRecord}>记录当前读数</button>
        {!!rows.length && <button type="button" className="btn-outline" onClick={onClear}>
          <Trash2 size={14} aria-hidden="true" />清空记录
        </button>}
      </div>
    </div>
    {!!rows.length && <div className="bench-table-scroll" tabIndex={0} role="region" aria-label="读数列表">
      <table><thead><tr>{headers.map(label=><th key={label} scope="col">{label}</th>)}</tr></thead>
        <tbody>{rows.map((row,i)=><tr key={i}>{row.map((value,j)=><td key={j}>{value}</td>)}</tr>)}</tbody>
      </table>
    </div>}
  </section>
}
