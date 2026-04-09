import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'

function HomePage() {
  const { user } = useAuth()

  return (
    <div className="page-shell">
      <Navbar />
      <main className="content-card">
        <p className="eyebrow">Skill 14</p>
        <h1>Welcome to Home</h1>
        <p>You are logged in as <strong>{user?.username}</strong>.</p>
        <p>This page is protected and only visible when a logged-in user exists in localStorage.</p>
      </main>
    </div>
  )
}

export default HomePage
