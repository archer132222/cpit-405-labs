import { HashRouter, BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './Home'
import About from './About'

function App() {
  return (
    <HashRouter>
      <nav>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/About">About us</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />} />
      </Routes>
    </HashRouter>
  )
}

export default App