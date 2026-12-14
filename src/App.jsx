import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import SearchPage from './pages/SearchPage.jsx'
import './App.css'

function App() {
  const [page, setPage] = useState('Search')

  return (
    <div className="app">
      <TopBar active={page} onSelect={setPage} />
      <main className="main">
        {page === 'Search' ? (
          <SearchPage />
        ) : (
          <div className="placeholder">หน้า {page} — กำลังพัฒนา</div>
        )}
      </main>
    </div>
  )
}

export default App
