import { useMemo, useState } from 'react'
import { DocIcon, FolderIcon } from '../Icons.jsx'
import { formatThaiDate } from '../../utils/thaiDate.js'

const MODES = [
  { id: 'doctor', label: 'ชื่อแพทย์' },
  { id: 'date', label: 'วันที่' },
]

const byDateDesc = (a, b) => b.date.localeCompare(a.date)

// Build root -> branch groups for the chosen mode. A branch is always one visit.
const buildGroups = (mode, visits, doctors) => {
  const branch = (v, label) => ({ id: v.id, label, count: v.documents.length })

  if (mode === 'doctor') {
    return doctors
      .map((d) => ({
        id: `doctor:${d}`,
        label: d,
        items: visits.filter((v) => v.doctor === d).sort(byDateDesc).map((v) => branch(v, formatThaiDate(v.date))),
      }))
      .filter((g) => g.items.length > 0)
  }

  const dates = [...new Set(visits.map((v) => v.date))].sort().reverse()
  return dates.map((date) => ({
    id: `date:${date}`,
    label: formatThaiDate(date),
    items: visits.filter((v) => v.date === date).map((v) => branch(v, v.doctor)),
  }))
}

// Wrap the matched part of a label in <mark>.
function Highlight({ text, query }) {
  const i = query ? text.toLowerCase().indexOf(query) : -1
  if (i < 0) return text
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + query.length)}</mark>
      {text.slice(i + query.length)}
    </>
  )
}

function VisitTree({ visits, doctors, selectedId, onSelect }) {
  const [mode, setMode] = useState('doctor')
  const [filter, setFilter] = useState('')
  const [collapsed, setCollapsed] = useState(() => new Set())

  const query = filter.trim().toLowerCase()

  const groups = useMemo(() => {
    const all = buildGroups(mode, visits, doctors)
    if (!query) return all
    // Keep only branches that match. If a root itself matches, keep all of its branches.
    return all
      .map((g) =>
        g.label.toLowerCase().includes(query)
          ? g
          : { ...g, items: g.items.filter((it) => it.label.toLowerCase().includes(query)) },
      )
      .filter((g) => g.items.length > 0)
  }, [mode, visits, doctors, query])

  const toggle = (id) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <div className="visit-tree">
      <div className="folder-tabs">
        {MODES.map((m) => (
          <button
            key={m.id}
            className={m.id === mode ? 'folder-tab active' : 'folder-tab'}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="tree-filter">
        <input
          type="search"
          placeholder={mode === 'doctor' ? 'กรองวันที่ หรือชื่อแพทย์…' : 'กรองชื่อแพทย์ หรือวันที่…'}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />
      </div>

      <div className="visit-tree-body">
        {groups.length === 0 ? (
          <div className="tree-empty">ไม่พบรายการที่ตรงกับ “{filter}”</div>
        ) : (
          <ul className="tree">
            {groups.map((g) => {
              // While filtering, always show the matching branches.
              const open = query !== '' || !collapsed.has(g.id)
              return (
                <li key={g.id}>
                  <div className="tree-row" style={{ paddingLeft: 8 }} onClick={() => toggle(g.id)}>
                    <span className="tree-caret">{open ? '▾' : '▸'}</span>
                    <FolderIcon open={open} />
                    <span className="tree-root-label">
                      <Highlight text={g.label} query={query} />
                    </span>
                  </div>
                  {open && (
                    <ul className="tree">
                      {g.items.map((it) => (
                        <li key={it.id}>
                          <div
                            className={it.id === selectedId ? 'tree-row selected' : 'tree-row'}
                            style={{ paddingLeft: 30 }}
                            onClick={() => onSelect(it.id)}
                          >
                            <DocIcon />
                            <span className="tree-label">
                              <Highlight text={it.label} query={query} />
                            </span>
                            <span className="tree-count">{it.count}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </div>
  )
}

export default VisitTree
