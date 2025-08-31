import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { rolePath } from '../roles'

export default function Signup(){
  const { signup } = useAuth()
  const nav = useNavigate()
  const [form, setForm] = useState({ fullName:'', email:'', password:'', role:'EMPLOYEE' })
  const [err, setErr] = useState('')

  const submit = async (e)=>{
    e.preventDefault(); setErr('')
    try {
      const u = await signup(form)   // no managerId in signup
      nav(rolePath(u.role), { replace: true })
    } catch(e){ setErr(String(e.message || e)) }
  }

  return (
    <div className="card">
      <h2>Signup</h2>
      {err && <p style={{color:'crimson'}}>{err}</p>}
      <form onSubmit={submit} className="row">
        <div className="col"><label>Full Name</label><input value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} required/></div>
        <div className="col"><label>Email</label><input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/></div>
        <div className="col"><label>Password</label><input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/></div>
        <div className="col"><label>Role</label>
          <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option>EMPLOYEE</option><option>MANAGER</option><option>ADMIN</option>
          </select>
        </div>
        <div className="col" style={{alignSelf:'end'}}><button className="btn">Create Account</button></div>
      </form>
    </div>
  )
}
