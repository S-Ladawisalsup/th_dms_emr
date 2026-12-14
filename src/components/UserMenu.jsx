import { useEffect, useRef, useState } from 'react'

// Mock profile picture: a generic person silhouette.
function ProfileImage({ size }) {
  return (
    <svg className="profile-img" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="20" fill="#d2d6de" />
      <circle cx="20" cy="15" r="7" fill="#ffffff" />
      <path d="M7 34c2-7 7-10 13-10s11 3 13 10a20 20 0 0 1-26 0z" fill="#ffffff" />
    </svg>
  )
}

function UserMenu({ user }) {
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
        <ProfileImage size={26} />
        {user.name}
        <span className="caret">▾</span>
      </button>
      {open && (
        <div className="dropdown">
          <div className="profile">
            <ProfileImage size={80} />
            <div className="profile-name">{user.name}</div>
            <div className="profile-detail">รหัสพนักงาน: {user.employeeId}</div>
            <div className="profile-detail">ตำแหน่ง: {user.position}</div>
          </div>
          <div className="dropdown-footer">
            <button className="dropdown-item" onClick={() => setOpen(false)}>
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default UserMenu
