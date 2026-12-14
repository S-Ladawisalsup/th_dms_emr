import HospitalLogo from './HospitalLogo.jsx'
import UserMenu from './UserMenu.jsx'

const MENUS = ['Search', 'EMR', 'Directory', 'Document']

function TopBar({ active, onSelect }) {
  return (
    <header className="topbar">
      <HospitalLogo />
      <nav className="menu">
        {MENUS.map((m) => (
          <button
            key={m}
            className={m === active ? 'menu-item active' : 'menu-item'}
            onClick={() => onSelect(m)}
          >
            {m}
          </button>
        ))}
      </nav>
      <UserMenu userName="นพ. สมชาย ใจดี" />
    </header>
  )
}

export default TopBar
