import { useState } from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const API_BASE_URL = 'http://localhost:8081/api'

function LoginPage() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [error, setError] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      const response = await axios.post(`${API_BASE_URL}/login`, formData)
      login({
        userId: response.data.userId,
        username: response.data.username,
      })
      setError('')
      navigate('/home')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed.')
    }
  }

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <h1>Login</h1>
        <p>Use your username and password to access the app.</p>
        <form className="auth-form" onSubmit={handleSubmit}>
          <input name="username" placeholder="Username" value={formData.username} onChange={handleChange} required />
          <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required />
          <button type="submit">Login</button>
        </form>
        {error ? <p className="error-text">{error}</p> : null}
        <p>
          New here? <Link to="/register">Register</Link>
        </p>
        <p className="helper-text">Default demo user: `student1` / `password123`</p>
      </div>
    </div>
  )
}

export default LoginPage
