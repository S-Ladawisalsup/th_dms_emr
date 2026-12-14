import { useState } from 'react'
import PatientProfile from '../components/PatientProfile.jsx'

function DocumentPage() {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <div className="page">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <h3>Document</h3>
            <span className="panel-hint">ดับเบิลคลิกที่กล่องข้อมูลผู้ป่วยเพื่อย่อ/ขยาย</span>
          </div>
        </div>
        <div className="panel-body emr-body">
          <PatientProfile collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
          <section className="sub-box doc-bottom">
            {/* Reserved for the next step. */}
          </section>
        </div>
      </div>
    </div>
  )
}

export default DocumentPage
