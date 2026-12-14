import { useEffect, useRef, useState } from 'react'

const A4_RATIO = 210 / 297
const ZOOM_STEPS = [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3]
const PADDING = 16 // must match .viewer-canvas vertical padding
const DEFAULT_ZOOM = 2.5

// Dark document viewer: toolbar with zoom controls, then a scrolling stage that shows
// one A4 page. 100% = the page fits the visible height.
//   page          the page to draw (e.g. <MockDocument />)
//   info          text in the middle of the toolbar
//   toolbarExtra  extra controls at the right end of the toolbar
//   stageClass    extra classes for the stage (e.g. to make room for a thumbnail strip)
//   children      overlays drawn on top of the stage (thumbnail strip, forms, ...)
function ZoomableViewer({ page, info, toolbarExtra, stageClass = '', children }) {
  const [zoom, setZoom] = useState(DEFAULT_ZOOM)
  const [fitHeight, setFitHeight] = useState(0)
  const scrollRef = useRef(null)

  useEffect(() => {
    const el = scrollRef.current
    const ro = new ResizeObserver(() => setFitHeight(Math.max(el.clientHeight - PADDING * 2, 100)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const height = fitHeight * zoom
  const stepIndex = ZOOM_STEPS.indexOf(zoom)

  return (
    <div className="doc-viewer">
      <div className="viewer-toolbar">
        <button className="viewer-btn" onClick={() => setZoom(ZOOM_STEPS[stepIndex - 1])} disabled={stepIndex === 0} title="ซูมออก">−</button>
        <span className="viewer-zoom">{Math.round(zoom * 100)}%</span>
        <button className="viewer-btn" onClick={() => setZoom(ZOOM_STEPS[stepIndex + 1])} disabled={stepIndex === ZOOM_STEPS.length - 1} title="ซูมเข้า">+</button>
        <button className="viewer-btn viewer-btn-text" onClick={() => setZoom(1)} disabled={zoom === 1}>พอดีหน้า</button>
        <span className="viewer-info">{info}</span>
        {toolbarExtra}
      </div>

      <div className={`viewer-stage ${stageClass}`}>
        <div className="viewer-scroll" ref={scrollRef}>
          <div className="viewer-canvas">
            {fitHeight > 0 && (
              <div className="doc-page" style={{ height, width: height * A4_RATIO }}>
                {page}
              </div>
            )}
          </div>
        </div>
        {children}
      </div>
    </div>
  )
}

export default ZoomableViewer
