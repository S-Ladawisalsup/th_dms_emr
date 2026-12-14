export function FolderIcon({ open }) {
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

export function DocIcon() {
  return (
    <svg className="folder-icon" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 2h9l5 5v13a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z" fill="#3c8dbc" />
      <path d="M15 2v5h5" fill="#a9cde3" />
      <path d="M8 12h8M8 15h8M8 18h5" stroke="#fff" strokeWidth="1.5" />
    </svg>
  )
}
