import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <div>
        <strong>Skill 14 Auth App</strong>
      </div>
      <div className="nav-links">
        <Link to="/home">Home</Link>
        <Link to="/profile">Profile</Link>
        <button type="button" onClick={handleLogout}>
          Logout
        </button>
        {user ? <span className="welcome-pill">{user.username}</span> : null}
      </div>
    </nav>
  )
}

export default Navbar
