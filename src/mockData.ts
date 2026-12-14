// Mock data for the UI showcase only. No backend is involved.

export type Patient = {
  hn: string
  name: string
  age: number
  gender: 'ชาย' | 'หญิง'
  department: string
  status: 'รอตรวจ' | 'กำลังตรวจ' | 'ตรวจเสร็จ'
  lastVisit: string
}

export const patients: Patient[] = [
  { hn: 'HN-000123', name: 'สมชาย ใจดี', age: 45, gender: 'ชาย', department: 'อายุรกรรม', status: 'รอตรวจ', lastVisit: '2026-12-14' },
  { hn: 'HN-000124', name: 'สมหญิง รักสุข', age: 32, gender: 'หญิง', department: 'สูตินรีเวช', status: 'กำลังตรวจ', lastVisit: '2026-12-14' },
  { hn: 'HN-000125', name: 'ประเสริฐ มั่นคง', age: 67, gender: 'ชาย', department: 'หัวใจ', status: 'ตรวจเสร็จ', lastVisit: '2026-12-13' },
  { hn: 'HN-000126', name: 'วิไล ศรีสวัสดิ์', age: 28, gender: 'หญิง', department: 'ผิวหนัง', status: 'รอตรวจ', lastVisit: '2026-12-12' },
  { hn: 'HN-000127', name: 'อนุชา พงษ์ไทย', age: 54, gender: 'ชาย', department: 'อายุรกรรม', status: 'ตรวจเสร็จ', lastVisit: '2026-12-11' },
  { hn: 'HN-000128', name: 'กาญจนา ทองดี', age: 39, gender: 'หญิง', department: 'กุมารเวช', status: 'กำลังตรวจ', lastVisit: '2026-12-14' },
]
