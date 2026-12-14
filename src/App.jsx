import { useState } from 'react'
import TopBar from './components/TopBar.jsx'
import SearchPage from './pages/SearchPage.jsx'
import DirectoryPage from './pages/DirectoryPage.jsx'
import EmrPage from './pages/EmrPage.jsx'
import DocumentPage from './pages/DocumentPage.jsx'
import './App.css'

const PAGES = {
  Search: SearchPage,
  EMR: EmrPage,
  Directory: DirectoryPage,
  Document: DocumentPage,
}

function App() {
  const [page, setPage] = useState('Search')
  const Page = PAGES[page]

  return (
    <div className="app">
      <TopBar active={page} onSelect={setPage} />
      <main className="main">
        {Page ? <Page /> : <div className="placeholder">หน้า {page} — กำลังพัฒนา</div>}
      </main>
    </div>
  )
}

export default App
