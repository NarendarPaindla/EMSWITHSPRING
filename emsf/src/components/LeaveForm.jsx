import { useEffect, useState } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

export default function LeaveForm({ onCreated }){
  const { user } = useAuth()
  const [form, setForm] = useState({ startDate:'', endDate:'', reason:'', managerId:'' })
  const [managers, setManagers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const list = await api.listByRole('MANAGER')
      setManagers(list)
      // preselect current manager if employee already has one
      if (user?.managerId) {
        setForm(f => ({ ...f, managerId: String(user.managerId) }))
      }
    }
    load()
  }, [user])

  const submit = async (e)=>{
    e.preventDefault(); setError(''); setLoading(true)
    try{
      const payload = {
        employeeId: user.id,
        startDate: form.startDate,
        endDate: form.endDate,
        reason: form.reason,
        managerId: form.managerId ? Number(form.managerId) : null
      }
      await api.applyLeave(payload)
      setForm({ startDate:'', endDate:'', reason:'', managerId: user?.managerId ? String(user.managerId) : '' })
      onCreated?.()
    }catch(err){ setError(err.message) } finally { setLoading(false) }
  }

  return (
    <div className="card">
      <h3>Apply Leave</h3>
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <form onSubmit={submit} className="row">
        <div className="col">
          <label>Manager</label>
          <select value={form.managerId} onChange={e=>setForm({...form, managerId:e.target.value})}
                  required={!user?.managerId}>
            <option value="">-- Select Manager --</option>
            {managers.map(m => (
              <option key={m.id} value={m.id}>
                #{m.id} — {m.fullName} ({m.email})
              </option>
            ))}
          </select>
          {!user?.managerId && <small>Select your manager (required once).</small>}
        </div>

        <div className="col">
          <label>Start Date</label>
          <input type="date" value={form.startDate} onChange={e=>setForm({...form,startDate:e.target.value})} required/>
        </div>
        <div className="col">
          <label>End Date</label>
          <input type="date" value={form.endDate} onChange={e=>setForm({...form,endDate:e.target.value})} required/>
        </div>
        <div className="col">
          <label>Reason</label>
          <input value={form.reason} onChange={e=>setForm({...form,reason:e.target.value})} placeholder="Short reason"/>
        </div>
        <div className="col" style={{alignSelf:'end'}}>
          <button className="btn" disabled={loading}>{loading?'Submitting...':'Submit'}</button>
        </div>
      </form>
    </div>
  )
}
