import { useState } from 'react'
import { FolderIcon } from '../Icons.jsx'
import DocThumb from './DocThumb.jsx'
import { formatThaiDate } from '../../utils/thaiDate.js'

const codeOf = (node) => node.label.split(' ')[0]

// Keep only the Directory nodes that hold an indexed document (or have a descendant that does),
// attaching the documents filed directly under each node.
const pruneTree = (nodes, docs) =>
  nodes
    .map((n) => {
      const children = pruneTree(n.children, docs)
      const own = docs.filter((d) => d.index.directory === codeOf(n))
      const total = own.length + children.reduce((sum, c) => sum + c.total, 0)
      return { ...n, children, docs: own, total }
    })
    .filter((n) => n.total > 0)

function Folder({ node, depth, collapsed, onToggle, selectedId, onSelect }) {
  const open = !collapsed.has(node.id)
  return (
    <li>
      <div className="tree-row" style={{ paddingLeft: depth * 14 + 4 }} onClick={() => onToggle(node.id)}>
        <span className="tree-caret">{open ? '▾' : '▸'}</span>
        <FolderIcon open={open} />
        <span className="tree-label">
          <span className="tree-code">{codeOf(node)}</span> {node.label.split(' ').slice(1).join(' ')}
        </span>
        <span className="tree-count">{node.total}</span>
      </div>
      {open && (
        <>
          {node.docs.length > 0 && (
            <div className="thumb-grid" style={{ paddingLeft: depth * 14 + 24 }}>
              {node.docs.map((d) => (
                <DocThumb
                  key={d.id}
                  doc={d}
                  selected={d.id === selectedId}
                  onSelect={onSelect}
                  caption={formatThaiDate(d.index.date)}
                />
              ))}
            </div>
          )}
          {node.children.length > 0 && (
            <ul className="tree">
              {node.children.map((c) => (
                <Folder
                  key={c.id}
                  node={c}
                  depth={depth + 1}
                  collapsed={collapsed}
                  onToggle={onToggle}
                  selectedId={selectedId}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          )}
        </>
      )}
    </li>
  )
}

// Middle box: indexed documents, shown as thumbnails inside the Directory tree.
function IndexedTree({ tree, docs, selectedId, onSelect }) {
  const [collapsed, setCollapsed] = useState(() => new Set())
  const pruned = pruneTree(tree, docs)

  const toggle = (id) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  return (
    <div className="doc-column">
      <div className="doc-column-header">
        เอกสารที่ index แล้ว <span className="tree-count">{docs.length}</span>
      </div>
      <div className="doc-column-body">
        <ul className="tree">
          {pruned.map((n) => (
            <Folder
              key={n.id}
              node={n}
              depth={0}
              collapsed={collapsed}
              onToggle={toggle}
              selectedId={selectedId}
              onSelect={onSelect}
            />
          ))}
        </ul>
      </div>
    </div>
  )
}

export default IndexedTree
