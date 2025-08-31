import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import UserTable from '../components/UserTable'
import LeaveList from '../components/LeaveList'
import TabSwitch from '../components/TabSwitch'

export default function AdminPanel(){
  const { user } = useAuth()
  const [tab, setTab] = useState('users')

  const [leaves, setLeaves] = useState(null)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)

  const loadLeaves = async ()=> setLeaves(await api.allLeaves(page, size))
  useEffect(()=>{ loadLeaves() }, [page, size])

  const del = async (id)=>{ await api.deleteLeave(id); setPage(0); loadLeaves() }

  if (!user) return <p className="card">Please login as Admin.</p>
  return (
    <>
      <div className="card"><h2>Admin Panel</h2><p>Manage users & all leaves.</p></div>

      <TabSwitch
        tabs={[
          { value:'users', label:'Users' },
          { value:'leaves', label:'All Leaves' }
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab==='users' && <UserTable/>}
      {tab==='leaves' && (
        <LeaveList
          pageData={leaves}
          showActions
          onDelete={del}
          onPageChange={setPage}
          onPageSize={(s)=>{ setSize(s); setPage(0) }}
        />
      )}
    </>
  )
}
