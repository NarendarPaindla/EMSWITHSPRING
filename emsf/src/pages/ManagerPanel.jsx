import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import LeaveList from '../components/LeaveList'
import LeaveForm from '../components/LeaveForm'

export default function ManagerPanel(){
  const { user } = useAuth()
  const [employees, setEmployees] = useState([])
  const [teamLeaves, setTeamLeaves] = useState([])
  const [myLeaves, setMyLeaves] = useState([])

  const load = async ()=>{
    if (!user) return
    setEmployees(await api.employeesOfManager(user.id))
    setTeamLeaves(await api.managerLeaves(user.id))
    setMyLeaves(await api.myLeaves(user.id)) // manager's own leaves
  }
  useEffect(()=>{ load() }, [user])

  const approve = async (id)=>{ await api.setLeaveStatus(id, 'APPROVED'); load() }
  const reject  = async (id)=>{ await api.setLeaveStatus(id, 'REJECTED');  load() }

  if (!user) return <p className="card">Please login as a Manager.</p>
  return (
    <>
      <div className="card"><h2>Manager Panel</h2><p>Welcome, <b>{user.fullName}</b>.</p></div>

      <div className="card">
        <h3>My Employees</h3>
        <ul>{employees.map(e=><li key={e.id}>#{e.id} — {e.fullName} ({e.email})</li>)}</ul>
        {employees.length===0 && <p>No employees assigned.</p>}
      </div>

      <LeaveList items={teamLeaves} showActions onApprove={approve} onReject={reject}/>

      {/* Manager as employee */}
      <LeaveForm onCreated={load}/>
      <LeaveList items={myLeaves}/>
    </>
  )
}
