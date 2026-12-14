import { useState } from 'react'
import { patient } from '../data/patientMock.js'
import { formatThaiDate } from '../utils/thaiDate.js'
import { doctors, visits } from '../data/emrMock.js'
import VisitTree from '../components/emr/VisitTree.jsx'
import DocumentViewer from '../components/emr/DocumentViewer.jsx'

const ageOf = (iso) => {
  const birth = new Date(iso)
  const now = new Date()
  let age = now.getFullYear() - birth.getFullYear()
  const beforeBirthday =
    now.getMonth() < birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate())
  if (beforeBirthday) age -= 1
  return age
}

// Mock patient photo: a person silhouette in a square frame.
function PatientPhoto() {
  return (
    <svg className="patient-photo" viewBox="0 0 30 36" aria-hidden="true">
      <rect width="30" height="36" fill="#d2d6de" />
      <circle cx="15" cy="13" r="6.5" fill="#fff" />
      <path d="M3 36c1-8 6-12 12-12s11 4 12 12z" fill="#fff" />
    </svg>
  )
}

function Tags({ items, variant }) {
  if (items.length === 0) return <span className="muted">ไม่มี</span>
  return items.map((t) => (
    <span key={t} className={`tag tag-${variant}`}>{t}</span>
  ))
}

function PatientProfile({ collapsed, onToggle }) {
  const p = patient
  const dob = `${formatThaiDate(p.birthDate)} (${ageOf(p.birthDate)} ปี)`

  return (
    <section
      className={collapsed ? 'sub-box patient-box collapsed' : 'sub-box patient-box'}
      onDoubleClick={onToggle}
      title="ดับเบิลคลิกเพื่อย่อ/ขยาย"
    >
      <PatientPhoto />

      {collapsed ? (
        <div className="patient-row">
          <span className="patient-name">{p.name}</span>
          <span><span className="field-label">HN</span> {p.hn}</span>
          <span><span className="field-label">วันเกิด</span> {dob}</span>
          <span>
            <span className="field-label">แพ้ยา</span> <Tags items={p.drugAllergies} variant="danger" />
          </span>
          <span className="expand-hint">▾ ดับเบิลคลิกเพื่อขยาย</span>
        </div>
      ) : (
        <div className="patient-detail">
          <div className="patient-info">
            <div className="patient-name">{p.name}</div>
            <dl className="fields fields-pairs">
              <dt>HN</dt><dd>{p.hn}</dd>
              <dt>เพศ</dt><dd>{p.gender}</dd>
              <dt>วันเกิด</dt><dd>{dob}</dd>
              <dt>หมู่เลือด</dt><dd>{p.bloodGroup}</dd>
              <dt>สิทธิ</dt><dd className="span-3">{p.rights}</dd>
            </dl>
          </div>

          <div className="patient-info">
            <dl className="fields">
              <dt>โรคประจำตัว</dt>
              <dd><Tags items={p.chronicDiseases} variant="warning" /></dd>
              <dt>แพ้ยา</dt>
              <dd><Tags items={p.drugAllergies} variant="danger" /></dd>
              <dt>แพ้อาหาร</dt>
              <dd><Tags items={p.foodAllergies} variant="danger" /></dd>
            </dl>
          </div>

          <div className="patient-info vitals">
            <div className="vitals-title">
              Vital signs <span className="muted">· {p.vitalSigns.measuredAt}</span>
            </div>
            <div className="vitals-grid">
              {p.vitalSigns.items.map((v) => (
                <div key={v.label} className="vital">
                  <span className="vital-label">{v.label}</span>
                  <span className="vital-value">
                    {v.value} <small>{v.unit}</small>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function EmrPage() {
  const [collapsed, setCollapsed] = useState(false)
  // Start on the most recent visit so the viewer is not empty.
  const [visitId, setVisitId] = useState(visits[0].id)
  const visit = visits.find((v) => v.id === visitId)

  return (
    <div className="page">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <h3>EMR</h3>
            <span className="panel-hint">ดับเบิลคลิกที่กล่องข้อมูลผู้ป่วยเพื่อย่อ/ขยาย</span>
          </div>
        </div>
        <div className="panel-body emr-body">
          <PatientProfile collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
          <div className="emr-bottom">
            <section className="sub-box emr-tree-box">
              <VisitTree visits={visits} doctors={doctors} selectedId={visitId} onSelect={setVisitId} />
            </section>
            <section className="sub-box emr-viewer-box">
              {visit ? (
                <DocumentViewer key={visit.id} visit={visit} />
              ) : (
                <div className="placeholder">เลือกรายการจากด้านซ้ายเพื่อดูเอกสาร</div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default EmrPage
