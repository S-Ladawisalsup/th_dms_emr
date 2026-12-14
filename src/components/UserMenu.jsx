import { useEffect, useRef, useState } from 'react'

function UserMenu({ userName }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  // Close the dropdown when clicking anywhere outside it.
  useEffect(() => {
    const onClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  return (
    <div className="user-menu" ref={ref}>
      <button className="user-button" onClick={() => setOpen((v) => !v)}>
        <span className="avatar">{userName.charAt(0)}</span>
        {userName}
        <span className="caret">▾</span>
      </button>
      {open && (
        <div className="dropdown">
          <button className="dropdown-item" onClick={() => setOpen(false)}>
            Logout
          </button>
        </div>
      )}
    </div>
  )
}

export default UserMenu
