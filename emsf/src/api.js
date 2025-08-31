const API = 'http://localhost:8080/api';

async function request(path, options = {}) {
  const res = await fetch(API + path, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
    body: options.body ? JSON.stringify(options.body) : undefined
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || res.statusText);
  }
  try { return await res.json(); } catch { return {}; }
}
const qp = (obj) => {
  const params = new URLSearchParams(Object.entries(obj).filter(([,v])=>v!==undefined && v!==null))
  const s = params.toString()
  return s ? `?${s}` : ''
}

export const api = {
  // auth
  signup: (user) => request('/auth/signup', { method:'POST', body: user }),
  login:  (email, password) => request('/auth/login', { method:'POST', body: { email, password }}),

  // users
  listUsers: () => request('/users'),
  listByRole: (role) => request(`/users/role/${role}`),
  getUser: (id) => request(`/users/${id}`),
  createUser: (u) => request('/users', { method:'POST', body:u }),
  updateUser: (id,u) => request(`/users/${id}`, { method:'PUT', body:u }),
  deleteUser: (id) => request(`/users/${id}`, { method:'DELETE' }),
  employeesOfManager: (managerId) => request(`/users/manager/${managerId}/employees`),

  // leaves (paged)
  applyLeave: (payload) => request('/leaves', { method:'POST', body: payload }),
  myLeaves: (employeeId, page=0, size=10) => request(`/leaves/employee/${employeeId}${qp({page,size})}`),
  managerLeaves: (managerId, page=0, size=10) => request(`/leaves/manager/${managerId}${qp({page,size})}`),
  allLeaves: (page=0, size=10) => request(`/leaves${qp({page,size})}`),
  setLeaveStatus: (leaveId, status) => request(`/leaves/${leaveId}/status`, { method:'PATCH', body: { status } }),
  deleteLeave: (id) => request(`/leaves/${id}`, { method:'DELETE' })
};
