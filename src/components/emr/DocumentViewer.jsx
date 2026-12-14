import { useEffect, useRef, useState } from 'react'
import MockDocument from './MockDocument.jsx'
import { formatThaiDate } from '../../utils/thaiDate.js'

const A4_RATIO = 210 / 297
const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]
const PADDING = 16 // must match .viewer-canvas vertical padding
const DEFAULT_ZOOM = 2.5

// Shows one visit's scanned pages: a large page that fits the box (zoomable),
// plus a vertical thumbnail strip overlapping the right edge.
// Mounted with key={visit.id}, so page and zoom reset when the visit changes.
function DocumentViewer({ visit }) {
  const [pageIndex, setPageIndex] = useState(0)
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const [showThumbs, setShowThumbs] = useState(true)
  const [fitHeight, setFitHeight] = useState(0)
  const scrollRef = useRef(null)

  // "Fit" = the page height that exactly fills the visible area.
  useEffect(() => {
    const el = scrollRef.current
    const ro = new ResizeObserver(() => setFitHeight(Math.max(el.clientHeight - PADDING * 2, 100)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const docs = visit.documents
  const doc = docs[pageIndex]
  const height = fitHeight * zoom
  const stepIndex = ZOOM_STEPS.indexOf(zoom)

  return (
    <div className="doc-viewer">
      <div className="viewer-toolbar">
        <button className="viewer-btn" onClick={() => setZoom(ZOOM_STEPS[stepIndex - 1])} disabled={stepIndex === 0} title="ซูมออก">−</button>
        <span className="viewer-zoom">{Math.round(zoom * 100)}%</span>
        <button className="viewer-btn" onClick={() => setZoom(ZOOM_STEPS[stepIndex + 1])} disabled={stepIndex === ZOOM_STEPS.length - 1} title="ซูมเข้า">+</button>
        <button className="viewer-btn viewer-btn-text" onClick={() => setZoom(1)} disabled={zoom === 1}>พอดีหน้า</button>
        <span className="viewer-info">
          {doc.code} {doc.title} · หน้า {pageIndex + 1}/{docs.length}
        </span>
        <span className="viewer-visit">
          {visit.doctor} · {formatThaiDate(visit.date)}
        </span>
        <button
          className={showThumbs ? 'viewer-btn viewer-btn-text active' : 'viewer-btn viewer-btn-text'}
          onClick={() => setShowThumbs((v) => !v)}
          title={showThumbs ? 'ซ่อน thumbnail' : 'แสดง thumbnail'}
        >
          ▤ Thumbnails
        </button>
      </div>

      <div className={showThumbs ? 'viewer-stage' : 'viewer-stage thumbs-hidden'}>
        <div className="viewer-scroll" ref={scrollRef}>
          <div className="viewer-canvas">
            {fitHeight > 0 && (
              <div className="doc-page" style={{ height, width: height * A4_RATIO }}>
                <MockDocument doc={doc} visit={visit} pageNo={pageIndex + 1} pageCount={docs.length} />
              </div>
            )}
          </div>
        </div>

        <button
          className="thumb-handle"
          onClick={() => setShowThumbs((v) => !v)}
          title={showThumbs ? 'ซ่อน thumbnail' : 'แสดง thumbnail'}
        >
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
      </div>
    </div>
  )
}

export default DocumentViewer
