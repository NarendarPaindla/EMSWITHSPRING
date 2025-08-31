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
    try { const u = await signup(form); nav(rolePath(u.role), { replace: true }) }
    catch(e){ setErr(String(e.message || e)) }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2 className="auth-title">Create your account</h2>
        <p className="auth-sub">Join EMS and start managing leaves efficiently.</p>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <form onSubmit={submit}>
          <label>Full Name</label>
          <input value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} required/>
          <label style={{marginTop:10}}>Email</label>
          <input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/>
          <label style={{marginTop:10}}>Password</label>
          <input type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required/>
          <label style={{marginTop:10}}>Role</label>
          <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
            <option>EMPLOYEE</option><option>MANAGER</option><option>ADMIN</option>
          </select>
          <div className="auth-footer">
            <button className="btn" style={{width:'100%'}}>Create Account</button>
          </div>
        </form>
      </div>
    </div>
  )
}
