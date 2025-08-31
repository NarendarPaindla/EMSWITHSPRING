import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import LeaveList from '../components/LeaveList'
import LeaveForm from '../components/LeaveForm'
import TabSwitch from '../components/TabSwitch'

export default function ManagerPanel(){
  const { user } = useAuth()
  const [tab, setTab] = useState('team')

  const [teamData, setTeamData] = useState(null)
  const [tPage, setTPage] = useState(0)
  const [tSize, setTSize] = useState(10)

  const [myData, setMyData] = useState(null)
  const [mPage, setMPage] = useState(0)
  const [mSize, setMSize] = useState(10)

  const [employees, setEmployees] = useState([])

  const load = async ()=>{
    if (!user) return
    setEmployees(await api.employeesOfManager(user.id))
    setTeamData(await api.managerLeaves(user.id, tPage, tSize))
    setMyData(await api.myLeaves(user.id, mPage, mSize))
  }
  useEffect(()=>{ load() }, [user, tPage, tSize, mPage, mSize])

  const approve = async (id)=>{ await api.setLeaveStatus(id, 'APPROVED'); load() }
  const reject  = async (id)=>{ await api.setLeaveStatus(id, 'REJECTED');  load() }

  if (!user) return <p className="card">Please login as a Manager.</p>
  return (
    <>
      <div className="card"><h2>Manager Panel</h2><p>Welcome, <b>{user.fullName}</b>.</p></div>

      <TabSwitch
        tabs={[
          { value:'team', label:'Team Leaves' },
          { value:'mine', label:'My Leaves' },
          { value:'apply', label:'Apply Leave' },
          { value:'people', label:'My Employees' }
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab==='team' && (
        <LeaveList
          pageData={teamData}
          showActions
          onApprove={approve}
          onReject={reject}
          onPageChange={setTPage}
          onPageSize={(s)=>{ setTSize(s); setTPage(0) }}
        />
      )}

      {tab==='mine' && (
        <LeaveList
          pageData={myData}
          onPageChange={setMPage}
          onPageSize={(s)=>{ setMSize(s); setMPage(0) }}
        />
      )}

      {tab==='apply' && <LeaveForm onCreated={()=>{ setMPage(0); setTPage(0); load() }}/>}

      {tab==='people' && (
        <div className="card">
          <h3>My Employees</h3>
          <table className="table">
            <thead><tr><th>Name</th><th>Email</th></tr></thead>
            <tbody>
              {employees.map(e=>(
                <tr key={e.id}>
                  <td>{e.fullName}</td>
                  <td>{e.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {employees.length===0 && <p>No employees assigned.</p>}
        </div>
      )}
    </>
  )
}
