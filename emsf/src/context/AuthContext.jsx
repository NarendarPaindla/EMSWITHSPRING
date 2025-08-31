import { createContext, useContext, useEffect, useState } from 'react'
import { api } from '../api'

const AuthCtx = createContext(null)
export const useAuth = () => useContext(AuthCtx)

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const raw = localStorage.getItem('ems_user')
    return raw ? JSON.parse(raw) : null
  })

  useEffect(() => {
    if (user) localStorage.setItem('ems_user', JSON.stringify(user))
    else localStorage.removeItem('ems_user')
  }, [user])

  const login = async (email, password) => {
    const u = await api.login(email, password)
    setUser(u)
    return u             // <-- return user so caller can redirect by role
  }
  const signup = async (payload) => {
    const u = await api.signup(payload)
    setUser(u)
    return u             // <-- same here
  }
  
  const logout = () => setUser(null)

  return <AuthCtx.Provider value={{user, login, signup, logout}}>
    {children}
  </AuthCtx.Provider>
}
