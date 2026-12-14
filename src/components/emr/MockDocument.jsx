import { patient } from '../../data/patientMock.js'
import { formatThaiDate } from '../../utils/thaiDate.js'

// Draws a fake scanned A4 page (210 x 297 units) so the viewer has something to show.
// Grey bars stand in for handwriting/printed text; a seed keeps each page stable.

const seeded = (seed) => {
  let h = 0
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0
  return () => {
    h = (h * 1103515245 + 12345) & 0x7fffffff
    return h / 0x7fffffff
  }
}

function Lines({ x, y, count, rand, maxWidth = 170 }) {
  return Array.from({ length: count }, (_, i) => (
    <rect
      key={i}
      x={x}
      y={y + i * 7}
      width={maxWidth * (0.45 + rand() * 0.55)}
      height={2.2}
      rx={1}
      fill="#9aa3ad"
    />
  ))
}

function NotesBody({ rand }) {
  const sections = ['อาการสำคัญ (CC)', 'ประวัติปัจจุบัน (PI)', 'การตรวจร่างกาย (PE)', 'การวินิจฉัย / แผนการรักษา']
  let y = 82
  return sections.map((title) => {
    const count = 3 + Math.floor(rand() * 4)
    const top = y
    y += 10 + count * 7 + 4
    return (
      <g key={title}>
        <text x={20} y={top} fontSize={5} fontWeight={500} fill="#333">{title}</text>
        <Lines x={24} y={top + 5} count={count} rand={rand} maxWidth={162} />
      </g>
    )
  })
}

function TableBody({ rand }) {
  const rows = 7 + Math.floor(rand() * 5)
  const cols = [20, 95, 140, 190]
  return (
    <g>
      <rect x={20} y={80} width={170} height={9} fill="#e9edf1" />
      {['รายการ', 'ผล / จำนวน', 'หน่วย / วิธีใช้'].map((h, i) => (
        <text key={h} x={cols[i] + 3} y={86} fontSize={4.5} fontWeight={500} fill="#333">{h}</text>
      ))}
      {Array.from({ length: rows }, (_, r) => {
        const y = 89 + r * 10
        return (
          <g key={r}>
            <line x1={20} x2={190} y1={y + 10} y2={y + 10} stroke="#d5dbe1" strokeWidth={0.4} />
            {cols.slice(0, 3).map((c, i) => (
              <rect key={i} x={c + 3} y={y + 4} width={(cols[i + 1] - c - 10) * (0.4 + rand() * 0.6)} height={2.2} rx={1} fill="#9aa3ad" />
            ))}
          </g>
        )
      })}
      <rect x={20} y={80} width={170} height={9 + rows * 10} fill="none" stroke="#b9c1c9" strokeWidth={0.5} />
    </g>
  )
}

function LetterBody({ rand }) {
  return (
    <g>
      <Lines x={30} y={88} count={6} rand={rand} maxWidth={150} />
      <Lines x={30} y={140} count={5} rand={rand} maxWidth={150} />
      <Lines x={30} y={185} count={3} rand={rand} maxWidth={150} />
    </g>
  )
}

const BODIES = { notes: NotesBody, table: TableBody, letter: LetterBody }

function MockDocument({ doc, visit, pageNo, pageCount }) {
  const rand = seeded(doc.id)
  const Body = BODIES[doc.layout]

  return (
    <svg className="mock-doc" viewBox="0 0 210 297" preserveAspectRatio="xMidYMid meet" style={{ fontFamily: 'Kanit, sans-serif' }}>
      <rect width={210} height={297} fill="#fffef9" />

      {/* Hospital header */}
      <circle cx={24} cy={17} r={7} fill="#3c8dbc" />
      <path d="M22.5 12.5h3v3h3v3h-3v3h-3v-3h-3v-3h3z" fill="#fff" />
      <text x={35} y={16} fontSize={7} fontWeight={500} fill="#2a5f80">โรงพยาบาลตัวอย่าง</text>
      <text x={35} y={22} fontSize={3.8} fill="#6b7785">Sample Hospital</text>
      <text x={190} y={16} fontSize={4} fill="#6b7785" textAnchor="end">{doc.code}</text>
      <line x1={15} x2={195} y1={29} y2={29} stroke="#3c8dbc" strokeWidth={0.8} />

      <text x={105} y={41} fontSize={7} fontWeight={500} fill="#222" textAnchor="middle">{doc.title}</text>

      {/* Patient info */}
      <rect x={15} y={47} width={180} height={21} rx={1.5} fill="none" stroke="#b9c1c9" strokeWidth={0.5} />
      <text x={20} y={55} fontSize={4.3} fill="#333">ชื่อ-สกุล: {patient.name}</text>
      <text x={120} y={55} fontSize={4.3} fill="#333">HN: {patient.hn}</text>
      <text x={20} y={63} fontSize={4.3} fill="#333">วันที่: {formatThaiDate(visit.date)}</text>
      <text x={120} y={63} fontSize={4.3} fill="#333">แพทย์: {visit.doctor}</text>

      <Body rand={rand} />

      {/* Signature */}
      <path
        d="M140 262c4-7 7 3 10-2s5-6 7 0 4 2 6-3 5 4 8 1"
        fill="none"
        stroke="#1f3f8f"
        strokeWidth={0.8}
        strokeLinecap="round"
      />
      <line x1={130} x2={185} y1={266} y2={266} stroke="#888" strokeWidth={0.4} strokeDasharray="1 1" />
      <text x={157.5} y={273} fontSize={4} fill="#333" textAnchor="middle">({visit.doctor})</text>

      <text x={105} y={290} fontSize={3.2} fill="#aaa" textAnchor="middle">
        Scanned document · หน้า {pageNo}/{pageCount}
      </text>
    </svg>
  )
}

export default MockDocument
