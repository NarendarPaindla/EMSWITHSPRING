import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { rolePath } from '../roles'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')

  const submit = async (e)=>{
    e.preventDefault(); setErr('')
    try { const u = await login(email, password); nav(rolePath(u.role), { replace: true }) }
    catch (e) { setErr(String(e.message || e)) }
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Sign in to manage your leaves and dashboard.</p>
        {err && <p style={{color:'crimson'}}>{err}</p>}
        <form onSubmit={submit}>
          <label>Email</label>
          <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="name@company.com" required/>
          <label style={{marginTop:10}}>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="••••••••" required/>
          <div className="auth-footer">
            <button className="btn" style={{width:'100%'}}>Login</button>
          </div>
        </form>
      </div>
    </div>
  )
}
