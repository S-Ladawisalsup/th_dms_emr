import MockDocument from '../emr/MockDocument.jsx'

// Clickable thumbnail of one scanned page with a short caption under it.
function DocThumb({ doc, selected, onSelect, caption }) {
  return (
    <button
      className={selected ? 'doc-thumb selected' : 'doc-thumb'}
      onClick={() => onSelect(doc.id)}
      title={doc.title}
    >
      <span className="doc-thumb-img">
        <MockDocument doc={doc} visit={doc.paper} pageNo={1} pageCount={1} />
      </span>
      <span className="doc-thumb-caption">{caption}</span>
    </button>
  )
}

export default DocThumb
