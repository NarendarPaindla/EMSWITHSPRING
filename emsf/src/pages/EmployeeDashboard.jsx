import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../api'
import LeaveForm from '../components/LeaveForm'
import LeaveList from '../components/LeaveList'
import TabSwitch from '../components/TabSwitch'

export default function EmployeeDashboard(){
  const { user } = useAuth()
  const [tab, setTab] = useState('apply')
  const [pageData, setPageData] = useState(null)
  const [page, setPage] = useState(0)
  const [size, setSize] = useState(10)

  const load = async ()=> {
    if (user) setPageData(await api.myLeaves(user.id, page, size))
  }
  useEffect(()=>{ load() }, [user, page, size])

  if (!user) return <p className="card">Please login.</p>
  return (
    <>
      <div className="card"><h2>Employee Dashboard</h2><p>You are logged in as <b>{user.fullName}</b>.</p></div>

      <TabSwitch
        tabs={[
          { value:'apply', label:'Apply Leave' },
          { value:'mine',  label:'My Leaves' }
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab==='apply' && <LeaveForm onCreated={()=>{ setPage(0); load() }}/>}
      {tab==='mine' && (
        <LeaveList
          pageData={pageData}
          onPageChange={setPage}
          onPageSize={(s)=>{ setSize(s); setPage(0) }}
        />
      )}
    </>
  )
}
