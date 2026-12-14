// Mock visit history for the EMR page: each visit is one doctor on one date,
// with the scanned documents filed for that visit.

const DOC_TYPES = {
  opdCard: { code: 'OPD-01', title: 'ใบบันทึกการตรวจผู้ป่วยนอก (OPD Card)', layout: 'notes' },
  rx: { code: 'OPD-02', title: 'ใบสั่งยา', layout: 'table' },
  cbc: { code: 'OPD-03-01', title: 'ผลตรวจเลือด', layout: 'table' },
  ua: { code: 'OPD-03-02', title: 'ผลตรวจปัสสาวะ', layout: 'table' },
  xray: { code: 'OPD-04', title: 'ผลตรวจทางรังสีวิทยา', layout: 'notes' },
  cert: { code: 'OPD-05', title: 'ใบรับรองแพทย์', layout: 'letter' },
  consent: { code: 'OPD-06', title: 'ใบยินยอมรับการรักษา', layout: 'letter' },
}

export const doctors = [
  'นพ. วิชัย รักษาดี',
  'พญ. กมลา ศรีสุข',
  'นพ. ธนา พงศ์แพทย์',
  'พญ. อรุณี ใจงาม',
]

const visit = (id, date, doctor, types) => ({
  id,
  date,
  doctor,
  documents: types.map((t, i) => ({ id: `${id}-p${i + 1}`, ...DOC_TYPES[t] })),
})

export const visits = [
  visit('v1', '2026-12-14', doctors[0], ['opdCard', 'rx', 'cbc']),
  visit('v2', '2026-12-14', doctors[1], ['opdCard', 'xray']),
  visit('v3', '2026-11-20', doctors[0], ['opdCard', 'rx']),
  visit('v4', '2026-10-05', doctors[2], ['opdCard']),
  visit('v5', '2026-09-12', doctors[0], ['opdCard', 'rx', 'cbc', 'ua']),
  visit('v6', '2026-09-12', doctors[3], ['cert']),
  visit('v7', '2026-07-01', doctors[1], ['opdCard', 'rx']),
  visit('v8', '2026-05-18', doctors[3], ['opdCard', 'consent']),
]
