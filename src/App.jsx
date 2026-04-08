import { Navigate, Route, Routes } from 'react-router-dom'
import CallbackPage from './pages/CallbackPage'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import './styles/auth.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/auth/callback" element={<CallbackPage />} />
      <Route path="/home" element={<HomePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
