import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import LeaveForm from '../components/LeaveForm'
import LeaveList from '../components/LeaveList'

export default function EmployeeDashboard(){
  const { user } = useAuth()
  const [leaves, setLeaves] = useState([])
  const load = async ()=> {
    if (user) setLeaves(await api.myLeaves(user.id))
  }
  useEffect(()=>{ load() }, [user])

  if (!user) return <p className="card">Please login. (Try esha@ems.com / esha123)</p>
  return (
    <>
      <div className="card"><h2>Employee Dashboard</h2><p>You are logged in as <b>{user.fullName}</b> ({user.role}).</p></div>
      <LeaveForm onCreated={load}/>
      <LeaveList items={leaves}/>
    </>
  )
}
