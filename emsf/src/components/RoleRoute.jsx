import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { rolePath } from '../roles'

export default function RoleRoute({ roles = [], children }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!roles.includes(user.role)) return <Navigate to={rolePath(user.role)} replace />
  return children
}
