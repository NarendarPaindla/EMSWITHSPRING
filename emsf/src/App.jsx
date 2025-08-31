import { NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import { rolePath } from './roles'
import Login from './pages/Login'
import Signup from './pages/Signup'
import EmployeeDashboard from './pages/EmployeeDashboard'
import ManagerPanel from './pages/ManagerPanel'
import AdminPanel from './pages/AdminPanel'
import RoleRoute from './components/RoleRoute'

export default function App(){
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const handleLogout = ()=>{ logout(); nav('/login') }

  return (
    <>
      <nav className="nav">
        <NavLink to="/" end>Home</NavLink>

        {/* show only relevant nav for role */}
        {user?.role === 'EMPLOYEE' && <NavLink to="/employee">Employee</NavLink>}
        {user?.role === 'MANAGER' && (
          <>
            <NavLink to="/manager">Manager</NavLink>
            <NavLink to="/employee">My Leaves</NavLink> {/* manager can also act as employee */}
          </>
        )}
        {user?.role === 'ADMIN' && <NavLink to="/admin">Admin</NavLink>}

        <div style={{marginLeft:'auto'}}>
          {user ? (
            <>
              <span style={{marginRight:8}}>Hi, {user.fullName} ({user.role})</span>
              <button className="btn" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/signup">Signup</NavLink>
            </>
          )}
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/login" element={<Login/>}/>
          <Route path="/signup" element={<Signup/>}/>

          {/* guard routes by role; manager also allowed on /employee */}
          <Route path="/employee" element={
            <RoleRoute roles={['EMPLOYEE','MANAGER']}>
              <EmployeeDashboard/>
            </RoleRoute>
          }/>
          <Route path="/manager" element={
            <RoleRoute roles={['MANAGER']}>
              <ManagerPanel/>
            </RoleRoute>
          }/>
          <Route path="/admin" element={
            <RoleRoute roles={['ADMIN']}>
              <AdminPanel/>
            </RoleRoute>
          }/>
        </Routes>
      </div>
    </>
  )
}

function Home(){
  const { user } = useAuth()
  const nav = useNavigate()

  useEffect(() => {
    if (user) {
      nav(rolePath(user.role), { replace: true }) // auto jump to their dashboard
    }
  }, [user, nav])

  return (
    <div className="card">
      <h1>Employee Management System</h1>
      <p>Login or Signup to continue. You’ll be taken to the right dashboard automatically based on your role.</p>
    </div>
  )
}
