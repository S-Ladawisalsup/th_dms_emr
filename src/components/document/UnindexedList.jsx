import DocThumb from './DocThumb.jsx'

// Right box: scanned documents not filed into any Directory yet.
function UnindexedList({ docs, selectedId, onSelect }) {
  return (
    <div className="doc-column">
      <div className="doc-column-header">
        ยังไม่ index <span className="tree-count tree-count-warn">{docs.length}</span>
      </div>
      <div className="doc-column-body unindexed-list">
        {docs.map((d) => (
          <DocThumb
            key={d.id}
            doc={d}
            selected={d.id === selectedId}
            onSelect={onSelect}
            caption={`สแกน ${d.scannedAt}`}
          />
        ))}
      </div>
    </div>
  )
}

export default UnindexedList
