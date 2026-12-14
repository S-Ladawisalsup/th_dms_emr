import { useState } from 'react'

// Flatten the Directory tree into indented <option>s, e.g. "OPD", "  OPD-01 ...".
const flatten = (nodes, depth = 0) =>
  nodes.flatMap((n) => [{ id: n.id, code: n.label.split(' ')[0], label: n.label, depth }, ...flatten(n.children, depth + 1)])

// Floating form over the full-page viewer for indexing the selected document.
// Mock only: Save shows a message but does not store anything.
// Mounted with key={doc.id}, so the fields reset when another document is selected.
function IndexForm({ doc, doctors, tree }) {
  const options = flatten(tree)
  const initialDir = doc.index ? options.find((o) => o.code === doc.index.directory)?.id ?? '' : ''

  const [date, setDate] = useState(doc.index?.date ?? '')
  const [doctor, setDoctor] = useState(doc.index?.doctor ?? '')
  const [directory, setDirectory] = useState(initialDir)
  const [minimized, setMinimized] = useState(false)
  const [saved, setSaved] = useState(false)

  const indexed = doc.index !== null
  const complete = date && doctor && directory

  const onSubmit = (e) => {
    e.preventDefault()
    setSaved(true)
  }

  const clear = () => {
    setDate('')
    setDoctor('')
    setDirectory('')
    setSaved(false)
  }

  return (
    <div className={minimized ? 'index-form minimized' : 'index-form'}>
      <div className="index-form-header" onClick={() => setMinimized((v) => !v)}>
        <span>Index เอกสาร</span>
        <span className={indexed ? 'status-badge done' : 'status-badge pending'}>
          {indexed ? 'Index แล้ว' : 'ยังไม่ index'}
        </span>
        <button
          type="button"
          className="index-form-toggle"
          title={minimized ? 'ขยายฟอร์ม' : 'ย่อฟอร์ม'}
        >
          {minimized ? '▴' : '▾'}
        </button>
      </div>

      {!minimized && (
        <form className="index-form-body" onSubmit={onSubmit} onChange={() => setSaved(false)}>
          <label>
            <span>วันที่</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
          <label>
            <span>แพทย์</span>
            <select value={doctor} onChange={(e) => setDoctor(e.target.value)}>
              <option value="">— เลือกแพทย์ —</option>
              {doctors.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </label>
          <label>
            <span>Directory</span>
            <select value={directory} onChange={(e) => setDirectory(e.target.value)}>
              <option value="">— เลือก directory —</option>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {'   '.repeat(o.depth)}{o.label}
                </option>
              ))}
            </select>
          </label>

          <div className="index-form-actions">
            {saved && <span className="saved-note">✓ บันทึกแล้ว (mock)</span>}
            <button type="button" className="btn btn-default" onClick={clear}>ล้าง</button>
            <button type="submit" className="btn btn-primary" disabled={!complete}>Save</button>
          </div>
        </form>
      )}
    </div>
  )
}

export default IndexForm
