import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function CallbackPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const redirectTimer = window.setTimeout(() => {
      navigate('/home', { replace: true })
    }, 800)

    return () => {
      window.clearTimeout(redirectTimer)
    }
  }, [navigate])

  return (
    <main className="card">
      <p className="tag">Auth Callback</p>
      <h1>Almost there</h1>
      <p className="muted">Login complete. Redirecting...</p>
    </main>
  )
}

export default CallbackPage
