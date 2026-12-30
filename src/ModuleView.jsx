import React, { useState } from 'react';
import { Download, Search } from 'lucide-react';
import { modules } from './data.js';
import { downloadCsv } from './csv.js';

export default function ModuleView({ name }) {
  const { columns, rows, noun, statusKey } = modules[name];
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const statusIndex = columns.findIndex(([key]) => key === statusKey);
  const statuses = [...new Set(rows.map(r => r[statusIndex]))];
  const visible = rows.filter(r =>
    (status === 'All' || r[statusIndex] === status) &&
    r.join(' ').toLowerCase().includes(query.toLowerCase()));
  const exportRows = () => downloadCsv(
    `tom-demo-${name.toLowerCase().replace(/[^a-z]+/g, '-')}.csv`,
    [['DEMONSTRATION DATA'], columns.map(c => c[1]), ...visible]);

  return <>
    <div className="metrics">
      <div className="metric"><div className="metric-top"><span>Total records</span></div><strong>{rows.length}</strong><div className="delta">Sample {noun} list</div></div>
      {statuses.slice(0, 3).map(s => <div className="metric" key={s}><div className="metric-top"><span>{s}</span></div><strong>{rows.filter(r => r[statusIndex] === s).length}</strong><div className="delta">of {rows.length}</div></div>)}
    </div>
    <section className="panel">
      <div className="panel-head alert-head">
        <div><h2>{name}</h2><p>Demonstration data · {visible.length} shown</p></div>
        <div className="alert-tools">
          <div className="search"><Search size={15}/><input aria-label={`Search ${noun} records`} placeholder="Search" value={query} onChange={e => setQuery(e.target.value)}/></div>
          <select className="filter" aria-label="Filter by status" value={status} onChange={e => setStatus(e.target.value)}>
            <option value="All">All statuses</option>
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
          <button className="primary" onClick={exportRows}><Download size={16}/> Export</button>
        </div>
      </div>
      {visible.length ? <div className="table-wrap"><table>
        <thead><tr>{columns.map(([key, label]) => <th key={key}>{label}</th>)}</tr></thead>
        <tbody>{visible.map(r => <tr key={r[0]}>{r.map((value, i) => <td key={columns[i][0]}>{value}</td>)}</tr>)}</tbody>
      </table></div> : <div className="empty">No matching records.</div>}
    </section>
  </>;
}
