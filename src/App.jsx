import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Activate from './pages/Activate'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Account from './pages/Account'
import Admin from './pages/Admin'
import './index.css'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/activate/:qrId" element={<Activate />} />
        <Route path="/contact/:vehicleId" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/account" element={<Account />} />
        {/* Admin route - not linked publicly, only you access it */}
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  )
}

export default App
