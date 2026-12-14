import { useState } from 'react'
import MenuItem from '@mui/material/MenuItem'
import Select from '@mui/material/Select'
import { DatePicker } from '@mui/x-date-pickers/DatePicker'
import dayjs from 'dayjs'

// Flatten the Directory tree into indented <option>s, e.g. "OPD", "  OPD-01 ...".
const flatten = (nodes, depth = 0) =>
  nodes.flatMap((n) => [{ id: n.id, code: n.label.split(' ')[0], label: n.label, depth }, ...flatten(n.children, depth + 1)])

// MUI Select with a grey placeholder when nothing is chosen.
function FieldSelect({ value, onChange, placeholder, labelOf = (v) => v, children }) {
  return (
    <Select
      size="small"
      fullWidth
      displayEmpty
      value={value}
      onChange={(e) => onChange(e.target.value)}
      renderValue={(v) => (v === '' ? <span className="select-placeholder">{placeholder}</span> : labelOf(v))}
      MenuProps={{ slotProps: { paper: { sx: { maxHeight: 320 } } } }}
      className="field-select"
    >
      {children}
    </Select>
  )
}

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

  // Any edit hides the "saved" note.
  const edit = (setter) => (value) => {
    setter(value)
    setSaved(false)
  }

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
          <div className="field">
            <span>วันที่</span>
            {/* Shown as พ.ศ. (DD/MM/BBBB); stored as an ISO "YYYY-MM-DD" string. */}
            <DatePicker
              className="field-date"
              value={date ? dayjs(date) : null}
              onChange={(v) => edit(setDate)(v && v.isValid() ? v.format('YYYY-MM-DD') : '')}
              slotProps={{ textField: { size: 'small', fullWidth: true } }}
            />
          </div>
          <div className="field">
            <span>แพทย์</span>
            <FieldSelect value={doctor} onChange={edit(setDoctor)} placeholder="— เลือกแพทย์ —">
              {doctors.map((d) => (
                <MenuItem key={d} value={d}>{d}</MenuItem>
              ))}
            </FieldSelect>
          </div>
          <div className="field field-wide">
            <span>Directory</span>
            <FieldSelect
              value={directory}
              onChange={edit(setDirectory)}
              placeholder="— เลือก directory —"
              labelOf={(id) => options.find((o) => o.id === id)?.label}
            >
              {options.map((o) => (
                <MenuItem key={o.id} value={o.id} sx={{ pl: 2 + o.depth * 2 }}>
                  {o.depth === 0 ? <strong>{o.label}</strong> : o.label}
                </MenuItem>
              ))}
            </FieldSelect>
          </div>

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
