import { useState } from 'react'
import { doctors, visits } from '../data/emrMock.js'
import PatientProfile from '../components/PatientProfile.jsx'
import VisitTree from '../components/emr/VisitTree.jsx'
import DocumentViewer from '../components/emr/DocumentViewer.jsx'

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
