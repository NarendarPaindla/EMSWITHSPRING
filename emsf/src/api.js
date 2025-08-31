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

export const api = {
  // auth
  signup: (user) => request('/auth/signup', { method:'POST', body: user }),
  login:  (email, password) => request('/auth/login', { method:'POST', body: { email, password }}),

  // users
  listUsers: () => request('/users'),
  listByRole: (role) => request(`/users/role/${role}`),        // <-- NEW
  getUser: (id) => request(`/users/${id}`),
  createUser: (u) => request('/users', { method:'POST', body:u }),
  updateUser: (id,u) => request(`/users/${id}`, { method:'PUT', body:u }),
  deleteUser: (id) => request(`/users/${id}`, { method:'DELETE' }),
  employeesOfManager: (managerId) => request(`/users/manager/${managerId}/employees`),

  // leaves
  applyLeave: (payload) => request('/leaves', { method:'POST', body: payload }), // include managerId when present
  myLeaves: (employeeId) => request(`/leaves/employee/${employeeId}`),
  managerLeaves: (managerId) => request(`/leaves/manager/${managerId}`),
  setLeaveStatus: (leaveId, status) => request(`/leaves/${leaveId}/status`, { method:'PATCH', body: { status } }),
  allLeaves: () => request('/leaves'),
  deleteLeave: (id) => request(`/leaves/${id}`, { method:'DELETE' })
};
