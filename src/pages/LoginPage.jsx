import { LOGIN_URL } from '../config/auth'

function LoginPage() {
  return (
    <main className="card">
      <p className="tag">BFF + Keycloak Login</p>
      <h1>Sign in to continue</h1>
      <p className="muted">
        Login is handled by your backend at <code>{LOGIN_URL}</code>. After a
        successful Keycloak flow, you return to <code>/auth/callback</code>.
      </p>
      <button
        className="primary-btn"
        onClick={() => window.location.assign(LOGIN_URL)}
      >
        Login with Keycloak
      </button>
    </main>
  )
}

export default LoginPage
