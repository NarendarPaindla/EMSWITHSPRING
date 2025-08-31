import { useEffect, useState } from 'react'
import { api } from '../api'

export default function UserTable(){
  const [list, setList] = useState([])
  const [form, setForm] = useState({ fullName:'', email:'', password:'', role:'EMPLOYEE', managerId:'' })
  const [editing, setEditing] = useState(null)
  const reload = async ()=> setList(await api.listUsers())
  useEffect(()=>{ reload() }, [])

  const submit = async (e)=>{
    e.preventDefault()
    const payload = {
      fullName: form.fullName, email: form.email, password: form.password,
      role: form.role, managerId: form.managerId ? Number(form.managerId) : null
    }
    if (editing) await api.updateUser(editing, payload)
    else await api.createUser(payload)
    setForm({ fullName:'', email:'', password:'', role:'EMPLOYEE', managerId:'' })
    setEditing(null); reload()
  }

  const edit = (u)=>{ setEditing(u.id); setForm({
    fullName:u.fullName, email:u.email, password:'', role:u.role, managerId:u.managerId || ''
  })}

  const del = async (id)=>{ await api.deleteUser(id); reload() }

  return (
    <>
      <div className="card">
        <h3>{editing ? 'Update User' : 'Create User'}</h3>
        <form onSubmit={submit} className="row">
          <div className="col"><label>Full Name</label><input value={form.fullName} onChange={e=>setForm({...form, fullName:e.target.value})} required/></div>
          <div className="col"><label>Email</label><input type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required/></div>
          <div className="col"><label>Password</label><input value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder={editing?'(leave empty to keep)':''} required={!editing}/></div>
          <div className="col"><label>Role</label>
            <select value={form.role} onChange={e=>setForm({...form, role:e.target.value})}>
              <option>EMPLOYEE</option><option>MANAGER</option><option>ADMIN</option>
            </select>
          </div>
          <div className="col"><label>Manager ID (if EMPLOYEE)</label><input value={form.managerId} onChange={e=>setForm({...form, managerId:e.target.value})} placeholder="e.g. 2"/></div>
          <div className="col" style={{alignSelf:'end'}}><button className="btn">{editing?'Update':'Create'}</button></div>
        </form>
      </div>

      <div className="card">
        <h3>Users</h3>
        <table className="table">
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>ManagerId</th><th>Actions</th></tr></thead>
          <tbody>
            {list.map(u=>(
              <tr key={u.id}>
                <td>{u.id}</td><td>{u.fullName}</td><td>{u.email}</td><td>{u.role}</td><td>{u.managerId ?? '-'}</td>
                <td className="actions">
                  <button className="btn" onClick={()=>edit(u)}>Edit</button>
                  <button className="btn" onClick={()=>del(u.id)} style={{background:'#dc3545'}}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {list.length===0 && <p>No users yet.</p>}
      </div>
    </>
  )
}
