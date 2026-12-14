// Mock scanned documents for the Document page.
// `paper` is what is printed on the page itself; `index` is the metadata a user
// assigns when filing it into the Directory tree (null = not indexed yet).
import { doctors } from './emrMock.js'

const doc = (id, code, title, layout, paperDate, paperDoctor, scannedAt, indexed) => ({
  id,
  code,
  title,
  layout,
  paper: { date: paperDate, doctor: paperDoctor },
  scannedAt,
  index: indexed ? { date: paperDate, doctor: paperDoctor, directory: code } : null,
})

export const scannedDocs = [
  // Indexed: filed into the Directory tree.
  doc('s01', 'OPD-01-01', 'ประวัติการเจ็บป่วย', 'notes', '2026-12-14', doctors[0], '14/12/2569 10:05', true),
  doc('s02', 'OPD-01-02', 'การตรวจร่างกาย', 'notes', '2026-12-14', doctors[0], '14/12/2569 10:05', true),
  doc('s03', 'OPD-02', 'ใบสั่งยา', 'table', '2026-12-14', doctors[0], '14/12/2569 10:06', true),
  doc('s04', 'OPD-02', 'ใบสั่งยา', 'table', '2026-11-20', doctors[0], '20/11/2569 11:40', true),
  doc('s05', 'OPD-03-01', 'ผลตรวจเลือด', 'table', '2026-12-14', doctors[0], '14/12/2569 10:07', true),
  doc('s06', 'OPD-03-02', 'ผลตรวจปัสสาวะ', 'table', '2026-09-12', doctors[0], '12/09/2569 14:22', true),
  doc('s07', 'OPD-05', 'ใบรับรองแพทย์', 'letter', '2026-09-12', doctors[3], '12/09/2569 15:01', true),
  doc('s08', "IPD-03-01", 'One Day Order', 'table', '2026-07-01', doctors[1], '01/07/2569 09:15', true),

  // Not indexed yet: just scanned in, waiting to be filed.
  doc('s09', 'OPD-04', 'ผลตรวจทางรังสีวิทยา', 'notes', '2026-12-14', doctors[1], '14/12/2569 13:30', false),
  doc('s10', 'OPD-01', 'ใบบันทึกการตรวจผู้ป่วยนอก (OPD Card)', 'notes', '2026-12-14', doctors[1], '14/12/2569 13:31', false),
  doc('s11', 'OPD-06', 'ใบยินยอมรับการรักษา', 'letter', '2026-12-14', doctors[1], '14/12/2569 13:31', false),
  doc('s12', 'OPD-02', 'ใบสั่งยา', 'table', '2026-12-14', doctors[1], '14/12/2569 13:32', false),
  doc('s13', 'IPD-02', 'บันทึกความก้าวหน้า (Progress Note)', 'notes', '2026-10-05', doctors[2], '14/12/2569 13:35', false),
]
