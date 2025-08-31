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
    try {
      const u = await login(email, password)
      nav(rolePath(u.role), { replace: true })
    } catch (e) { setErr(String(e.message || e)) }
  }

  return (
    <div className="card">
      <h2>Login</h2>
      {err && <p style={{color:'crimson'}}>{err}</p>}
      <form onSubmit={submit} className="row">
        <div className="col"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></div>
        <div className="col"><label>Password</label><input type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></div>
        <div className="col" style={{alignSelf:'end'}}><button className="btn">Login</button></div>
      </form>
    </div>
  )
}
