import { useState } from 'react'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, logout } = useAuth()
  const [page, setPage] = useState('login')

  if (user) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p className="text-xl">{user.name} ({user.email})</p>
        <button
          onClick={logout}
          className="rounded-lg bg-slate-900 px-4 py-2 text-white"
        >
          Logout
        </button>
        <Home />
      </div>
    )
  }

  return page === 'login' ? (
    <Login onNavigate={setPage} />
  ) : (
    <Register onNavigate={setPage} />
  )
}

export default App