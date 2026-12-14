import { useMemo, useState } from 'react'
import { patients, type Patient } from './mockData'
import './App.css'

const statusClass: Record<Patient['status'], string> = {
  รอตรวจ: 'badge badge-waiting',
  กำลังตรวจ: 'badge badge-active',
  ตรวจเสร็จ: 'badge badge-done',
}

function App() {
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return patients
    return patients.filter(
      (p) => p.name.toLowerCase().includes(q) || p.hn.toLowerCase().includes(q),
    )
  }, [query])

  const count = (s: Patient['status']) => patients.filter((p) => p.status === s).length

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">TH DMS EMR</div>
        <nav>
          <a className="active" href="#">แดชบอร์ด</a>
          <a href="#">ผู้ป่วย</a>
          <a href="#">นัดหมาย</a>
          <a href="#">เวชระเบียน</a>
          <a href="#">ตั้งค่า</a>
        </nav>
      </aside>

      <main className="content">
        <header className="topbar">
          <h1>แดชบอร์ด</h1>
          <span className="demo-tag">Sample UI · ข้อมูลจำลอง</span>
        </header>

        <section className="cards">
          <div className="card">
            <div className="card-label">ผู้ป่วยทั้งหมดวันนี้</div>
            <div className="card-value">{patients.length}</div>
          </div>
          <div className="card">
            <div className="card-label">รอตรวจ</div>
            <div className="card-value">{count('รอตรวจ')}</div>
          </div>
          <div className="card">
            <div className="card-label">กำลังตรวจ</div>
            <div className="card-value">{count('กำลังตรวจ')}</div>
          </div>
          <div className="card">
            <div className="card-label">ตรวจเสร็จ</div>
            <div className="card-value">{count('ตรวจเสร็จ')}</div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>รายชื่อผู้ป่วย</h2>
            <input
              type="search"
              placeholder="ค้นหาชื่อ หรือ HN"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <table>
            <thead>
              <tr>
                <th>HN</th>
                <th>ชื่อ-นามสกุล</th>
                <th>อายุ</th>
                <th>เพศ</th>
                <th>แผนก</th>
                <th>สถานะ</th>
                <th>เข้ารับบริการล่าสุด</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.hn}>
                  <td className="mono">{p.hn}</td>
                  <td>{p.name}</td>
                  <td>{p.age}</td>
                  <td>{p.gender}</td>
                  <td>{p.department}</td>
                  <td><span className={statusClass[p.status]}>{p.status}</span></td>
                  <td>{p.lastVisit}</td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty">ไม่พบข้อมูล</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  )
}

export default App
