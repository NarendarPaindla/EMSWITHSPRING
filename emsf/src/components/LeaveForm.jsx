import { useState } from 'react'
import { api } from '../api'
import { useAuth } from '../context/AuthContext'

export default function LeaveForm({ onCreated }){
  const { user } = useAuth()
  const [form, setForm] = useState({ startDate:'', endDate:'', reason:'' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e)=>{
    e.preventDefault(); setError(''); setLoading(true)
    try{
      await api.applyLeave({
        employeeId: user.id,
        startDate: form.startDate,
        endDate: form.endDate,
        reason: form.reason
      })
      setForm({ startDate:'', endDate:'', reason:'' })
      onCreated?.()
    }catch(err){ setError(err.message) } finally { setLoading(false) }
  }

  return (
    <div className="card">
      <h3>Apply Leave</h3>
      {error && <p style={{color:'crimson'}}>{error}</p>}
      <form onSubmit={submit} className="row">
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
