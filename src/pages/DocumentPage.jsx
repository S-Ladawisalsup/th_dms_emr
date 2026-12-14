import { useState } from 'react'
import PatientProfile from '../components/PatientProfile.jsx'
import ZoomableViewer from '../components/ZoomableViewer.jsx'
import MockDocument from '../components/emr/MockDocument.jsx'
import IndexedTree from '../components/document/IndexedTree.jsx'
import UnindexedList from '../components/document/UnindexedList.jsx'
import IndexForm from '../components/document/IndexForm.jsx'
import { scannedDocs } from '../data/documentMock.js'
import { doctors } from '../data/emrMock.js'
import { initialTree } from '../data/directoryMock.js'

const indexedDocs = scannedDocs.filter((d) => d.index)
const unindexedDocs = scannedDocs.filter((d) => !d.index)

function DocumentPage() {
  const [collapsed, setCollapsed] = useState(false)
  // Start on the first un-indexed document: that is the work waiting to be done.
  const [selectedId, setSelectedId] = useState(unindexedDocs[0]?.id ?? null)
  const doc = scannedDocs.find((d) => d.id === selectedId)
  // Preview border follows the box the document came from: green = indexed, orange = not yet.
  const tone = doc ? (doc.index ? 'tone-success' : 'tone-warning') : ''

  return (
    <div className="page">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <h3>Document</h3>
            <span className="panel-hint">ดับเบิลคลิกที่กล่องข้อมูลผู้ป่วยเพื่อย่อ/ขยาย · เลือก thumbnail เพื่อดูและ index เอกสาร</span>
          </div>
        </div>
        <div className="panel-body emr-body">
          <PatientProfile collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
          <div className="doc-bottom">
            <section className={`sub-box doc-viewer-box ${tone}`}>
              {doc ? (
                <ZoomableViewer
                  key={doc.id}
                  page={<MockDocument doc={doc} visit={doc.paper} pageNo={1} pageCount={1} />}
                  info={doc.index ? `${doc.index.directory} ${doc.title}` : `เอกสารสแกน ${doc.scannedAt}`}
                >
                  <IndexForm key={doc.id} doc={doc} doctors={doctors} tree={initialTree} />
                </ZoomableViewer>
              ) : (
                <div className="placeholder">เลือก thumbnail เพื่อดูเอกสาร</div>
              )}
            </section>
            <section className="sub-box doc-indexed-box tone-success">
              <IndexedTree tree={initialTree} docs={indexedDocs} selectedId={selectedId} onSelect={setSelectedId} />
            </section>
            <section className="sub-box doc-unindexed-box tone-warning">
              <UnindexedList docs={unindexedDocs} selectedId={selectedId} onSelect={setSelectedId} />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DocumentPage
