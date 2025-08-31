import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import UserTable from '../components/UserTable'
import LeaveList from '../components/LeaveList'

export default function AdminPanel(){
  const { user } = useAuth()
  const [leaves, setLeaves] = useState([])
  const load = async ()=> setLeaves(await api.allLeaves())
  useEffect(()=>{ load() }, [])
  const del = async (id)=>{ await api.deleteLeave(id); load() }

  if (!user) return <p className="card">Please login as Admin. (Try admin@ems.com / admin123)</p>
  return (
    <>
      <div className="card"><h2>Admin Panel</h2><p>Manage users & all leaves.</p></div>
      <UserTable/>
      <LeaveList items={leaves} showActions onDelete={del}/>
    </>
  )
}
