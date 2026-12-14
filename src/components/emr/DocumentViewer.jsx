import { useState } from 'react'
import MockDocument from './MockDocument.jsx'
import ZoomableViewer from '../ZoomableViewer.jsx'
import { formatThaiDate } from '../../utils/thaiDate.js'

// Shows one visit's scanned pages: a large zoomable page plus a vertical
// thumbnail strip overlapping the right edge (can be hidden).
// Mounted with key={visit.id}, so page and zoom reset when the visit changes.
function DocumentViewer({ visit }) {
  const [pageIndex, setPageIndex] = useState(0)
  const [showThumbs, setShowThumbs] = useState(true)

  const docs = visit.documents
  const doc = docs[pageIndex]
  const toggleLabel = showThumbs ? 'ซ่อน thumbnail' : 'แสดง thumbnail'

  return (
    <ZoomableViewer
      page={<MockDocument doc={doc} visit={visit} pageNo={pageIndex + 1} pageCount={docs.length} />}
      info={`${doc.code} ${doc.title} · หน้า ${pageIndex + 1}/${docs.length}`}
      stageClass={showThumbs ? 'has-strip' : 'has-strip thumbs-hidden'}
      toolbarExtra={
        <>
          <span className="viewer-visit">
            {visit.doctor} · {formatThaiDate(visit.date)}
          </span>
          <button
            className={showThumbs ? 'viewer-btn viewer-btn-text active' : 'viewer-btn viewer-btn-text'}
            onClick={() => setShowThumbs((v) => !v)}
            title={toggleLabel}
          >
            ▤ Thumbnails
          </button>
        </>
      }
    >
      <button className="thumb-handle" onClick={() => setShowThumbs((v) => !v)} title={toggleLabel}>
        {showThumbs ? '›' : '‹'}
      </button>

      <div className="thumb-strip" aria-hidden={!showThumbs}>
        {docs.map((d, i) => (
          <button
            key={d.id}
            className={i === pageIndex ? 'thumb active' : 'thumb'}
            onClick={() => setPageIndex(i)}
            title={`${d.code} ${d.title}`}
          >
            <MockDocument doc={d} visit={visit} pageNo={i + 1} pageCount={docs.length} />
            <span className="thumb-no">{i + 1}</span>
          </button>
        ))}
      </div>
    </ZoomableViewer>
  )
}

export default DocumentViewer
