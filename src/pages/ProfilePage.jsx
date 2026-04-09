import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'

const API_BASE_URL = 'http://localhost:8081/api'

function ProfilePage() {
  const { user } = useAuth()
  const [profile, setProfile] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/users/${user.userId}`)
        setProfile(response.data)
      } catch (err) {
        setError('Unable to load profile.')
      }
    }

    if (user?.userId) {
      fetchProfile()
    }
  }, [user])

  return (
    <div className="page-shell">
      <Navbar />
      <main className="content-card">
        <p className="eyebrow">Profile</p>
        <h1>User Profile</h1>
        {error ? <p className="error-text">{error}</p> : null}
        {profile ? (
          <div className="profile-grid">
            <div><strong>ID:</strong> {profile.id}</div>
            <div><strong>Full Name:</strong> {profile.fullName}</div>
            <div><strong>Username:</strong> {profile.username}</div>
            <div><strong>Email:</strong> {profile.email}</div>
          </div>
        ) : (
          <p>Loading profile...</p>
        )}
      </main>
    </div>
  )
}

export default ProfilePage
