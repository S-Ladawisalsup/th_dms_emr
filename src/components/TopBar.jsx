import HospitalLogo from './HospitalLogo.jsx'
import UserMenu from './UserMenu.jsx'

const MENUS = ['Search', 'EMR', 'Directory', 'Document']

const MOCK_USER = {
  name: 'นพ. สมชาย ใจดี',
  employeeId: 'EMP-001234',
  position: 'แพทย์อายุรกรรม',
}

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
      <UserMenu user={MOCK_USER} />
    </header>
  )
}

export default TopBar
