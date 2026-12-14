import { useEffect, useState } from 'react'
import { initialTree, newId } from '../data/directoryMock.js'

// ---------- Pure tree helpers ----------
const mapTree = (nodes, fn) =>
  nodes.map((n) => fn({ ...n, children: mapTree(n.children, fn) }))

const removeNode = (nodes, id) =>
  nodes.filter((n) => n.id !== id).map((n) => ({ ...n, children: removeNode(n.children, id) }))

const findNode = (nodes, id) => {
  for (const n of nodes) {
    if (n.id === id) return n
    const found = findNode(n.children, id)
    if (found) return found
  }
  return null
}

// Suggest a code for a new child, e.g. parent "OPD-03 ..." with 2 children -> "OPD-03-03".
const suggestLabel = (parent) => {
  const code = parent.label.split(' ')[0]
  const seq = String(parent.children.length + 1).padStart(2, '0')
  return `${code}-${seq} โฟลเดอร์ใหม่`
}

// Ids of every node that has children (used by "Expand all").
const allParentIds = (nodes) =>
  nodes.flatMap((n) => (n.children.length ? [n.id, ...allParentIds(n.children)] : []))

function FolderIcon({ open }) {
  return (
    <svg className="folder-icon" width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      {open ? (
        <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v1H7.5a2 2 0 0 0-1.9 1.4L3 18z M6 11h16l-3 9H3z" fill="#f39c12" />
      ) : (
        <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="#f39c12" />
      )}
    </svg>
  )
}

function TreeNode({ node, depth, expanded, editingId, onToggle, onContextMenu, onRename, onCancelEdit }) {
  const isOpen = expanded.has(node.id)
  const hasChildren = node.children.length > 0
  const isEditing = editingId === node.id
  const [code, ...rest] = node.label.split(' ')

  return (
    <li>
      <div
        className="tree-row"
        style={{ paddingLeft: depth * 22 + 8 }}
        onClick={() => !isEditing && onToggle(node.id)}
        onContextMenu={(e) => onContextMenu(e, node)}
      >
        <span className="tree-caret">{hasChildren ? (isOpen ? '▾' : '▸') : ''}</span>
        <FolderIcon open={isOpen && hasChildren} />
        {isEditing ? (
          <input
            className="tree-edit"
            autoFocus
            defaultValue={node.label}
            onClick={(e) => e.stopPropagation()}
            onFocus={(e) => e.target.select()}
            onKeyDown={(e) => {
              if (e.key === 'Enter') onRename(node.id, e.target.value)
              if (e.key === 'Escape') {
                e.target.value = node.label
                onCancelEdit()
              }
            }}
            onBlur={(e) => onRename(node.id, e.target.value)}
          />
        ) : (
          <span className="tree-label">
            <span className="tree-code">{code}</span>
            {rest.length > 0 && ` ${rest.join(' ')}`}
          </span>
        )}
      </div>
      {isOpen && hasChildren && (
        <ul className="tree">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              depth={depth + 1}
              expanded={expanded}
              editingId={editingId}
              onToggle={onToggle}
              onContextMenu={onContextMenu}
              onRename={onRename}
              onCancelEdit={onCancelEdit}
            />
          ))}
        </ul>
      )}
    </li>
  )
}

function DirectoryPage() {
  const [tree, setTree] = useState(initialTree)
  const [expanded, setExpanded] = useState(() => new Set(initialTree.map((n) => n.id)))
  const [editingId, setEditingId] = useState(null)
  const [menu, setMenu] = useState(null) // { x, y, node, isRoot }

  // Close the context menu on any outside click, scroll or Escape.
  useEffect(() => {
    if (!menu) return
    const close = () => setMenu(null)
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('click', close)
    window.addEventListener('scroll', close, true)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', close)
      window.removeEventListener('scroll', close, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [menu])

  const expandAll = () => setExpanded(new Set(allParentIds(tree)))
  // Collapse back to the default view: only the roots open.
  const collapseAll = () => setExpanded(new Set(tree.map((n) => n.id)))

  const toggle = (id) =>
    setExpanded((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })

  const openMenu = (e, node) => {
    e.preventDefault()
    const isRoot = tree.some((n) => n.id === node.id)
    setMenu({ x: e.clientX, y: e.clientY, node, isRoot })
  }

  const rename = (id, value) => {
    const label = value.trim()
    if (label) setTree((t) => mapTree(t, (n) => (n.id === id ? { ...n, label } : n)))
    setEditingId(null)
  }

  const addChild = (parentId) => {
    const parent = findNode(tree, parentId)
    const child = { id: newId(), label: suggestLabel(parent), children: [] }
    setTree((t) =>
      mapTree(t, (n) => (n.id === parentId ? { ...n, children: [...n.children, child] } : n)),
    )
    setExpanded((prev) => new Set(prev).add(parentId))
    setEditingId(child.id)
  }

  const remove = (node) => {
    const extra = node.children.length > 0 ? ' และโฟลเดอร์ย่อยทั้งหมด' : ''
    if (window.confirm(`ต้องการลบ "${node.label}"${extra} ใช่หรือไม่?`)) {
      setTree((t) => removeNode(t, node.id))
    }
  }

  return (
    <div className="page">
      <div className="panel">
        <div className="panel-header">
          <div className="panel-title">
            <h3>Directory</h3>
            <span className="panel-hint">คลิกเพื่อเปิด/ปิด · คลิกขวาเพื่อจัดการโฟลเดอร์</span>
          </div>
          <div className="panel-tools">
            <button className="btn btn-default" onClick={expandAll}>⊞ Expand all</button>
            <button className="btn btn-default" onClick={collapseAll}>⊟ Collapse all</button>
          </div>
        </div>
        <div className="panel-body">
          <ul className="tree tree-root">
            {tree.map((n) => (
              <TreeNode
                key={n.id}
                node={n}
                depth={0}
                expanded={expanded}
                editingId={editingId}
                onToggle={toggle}
                onContextMenu={openMenu}
                onRename={rename}
                onCancelEdit={() => setEditingId(null)}
              />
            ))}
          </ul>
        </div>
      </div>

      {menu && (
        <ul className="context-menu" style={{ top: menu.y, left: menu.x }}>
          <li onClick={() => addChild(menu.node.id)}>➕ Add directory</li>
          <li onClick={() => setEditingId(menu.node.id)}>✏️ Rename</li>
          <li
            className={menu.isRoot ? 'disabled' : 'danger'}
            onClick={(e) => {
              if (menu.isRoot) e.stopPropagation()
              else remove(menu.node)
            }}
          >
            🗑️ Delete
          </li>
        </ul>
      )}
    </div>
  )
}

export default DirectoryPage
