import { useState } from 'react'

function SearchPage() {
  const [hn, setHn] = useState('')

  // Mock up only: no search is performed.
  const onSubmit = (e) => {
    e.preventDefault()
  }

  return (
    <div className="search-page">
      <form className="search-box" onSubmit={onSubmit}>
        <input
          type="text"
          placeholder="กรอก HN เพื่อค้นหา"
          value={hn}
          onChange={(e) => setHn(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>
    </div>
  )
}

export default SearchPage
