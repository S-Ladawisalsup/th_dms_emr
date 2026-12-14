// Mock directory tree for the Directory page. Labels are "<code> <document type>".

let nextId = 1
const node = (label, children = []) => ({ id: `d${nextId++}`, label, children })

export const newId = () => `d${nextId++}`

export const initialTree = [
  node('OPD', [
    node('OPD-01 ใบบันทึกการตรวจผู้ป่วยนอก (OPD Card)', [
      node('OPD-01-01 ประวัติการเจ็บป่วย'),
      node('OPD-01-02 การตรวจร่างกาย'),
    ]),
    node('OPD-02 ใบสั่งยา'),
    node('OPD-03 ผลตรวจทางห้องปฏิบัติการ', [
      node('OPD-03-01 ผลตรวจเลือด'),
      node('OPD-03-02 ผลตรวจปัสสาวะ'),
    ]),
    node('OPD-04 ผลตรวจทางรังสีวิทยา'),
    node('OPD-05 ใบรับรองแพทย์'),
    node('OPD-06 ใบยินยอมรับการรักษา'),
  ]),
  node('IPD', [
    node('IPD-01 บันทึกรับผู้ป่วยใน (Admission Note)'),
    node('IPD-02 บันทึกความก้าวหน้า (Progress Note)'),
    node("IPD-03 คำสั่งการรักษาของแพทย์ (Doctor's Order)", [
      node('IPD-03-01 One Day Order'),
      node('IPD-03-02 Continuous Order'),
    ]),
    node("IPD-04 บันทึกทางการพยาบาล (Nurse's Note)"),
    node('IPD-05 บันทึกการผ่าตัด (Operative Note)'),
    node('IPD-06 สรุปการจำหน่าย (Discharge Summary)'),
  ]),
]
