import { useState } from 'react'
import { LOGOUT_URL } from '../config/auth'
import apiClient from '../api/client'

function HomePage() {
  const [isLoggingOut, setIsLoggingOut] = useState(false)
  const [error, setError] = useState('')

  const handleLogout = async () => {
    setIsLoggingOut(true)
    setError('')

    try {
      const response = await apiClient.post(LOGOUT_URL)

      const contentType = response.headers['content-type'] || ''
      if (!contentType.includes('application/json')) {
        throw new Error('Logout response must be JSON with keycloakLogoutUrl.')
      }

      const data = response.data
      const keycloakLogoutUrl = data?.keycloakLogoutUrl

      if (!keycloakLogoutUrl) {
        throw new Error('Missing keycloakLogoutUrl in logout response.')
      }

      window.location.assign(keycloakLogoutUrl)
    } catch (logoutError) {
      setError(
        logoutError instanceof Error
          ? logoutError.message
          : 'Unable to logout. Please try again.',
      )
      setIsLoggingOut(false)
    }
  }

  return (
    <main className="card">
      <p className="tag">Home</p>
      <h1>Welcome</h1>
      <p className="muted">
        You are now on <code>/home</code>. Your backend session cookie will be
        used for authenticated API calls.
      </p>
      <button
        className="primary-btn"
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        {isLoggingOut ? 'Logging out...' : 'Logout'}
      </button>
      {error ? <p className="error-text">{error}</p> : null}
    </main>
  )
}

export default HomePage
