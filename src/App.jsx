import { Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/home.jsx'
import Favorite from './pages/Favorite.jsx'
import Dashboard from './pages/dashboard.jsx'
import Navbar from './components/Navbar.jsx'

function App() {
  const [query, setQuery] = useState("")

  return (
    <>
      <Navbar query={query} setQuery={setQuery}/>
      <Routes>
        <Route path="/" element={<Home query={query} />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </>
  )
}

export default App  