export default function LeaveList({ items = [], showActions=false, onApprove, onReject, onDelete }){
    return (
      <div className="card">
        <h3>Leaves</h3>
        <table className="table">
          <thead>
            <tr><th>ID</th><th>Employee</th><th>From</th><th>To</th><th>Reason</th><th>Status</th>{showActions && <th>Actions</th>}</tr>
          </thead>
          <tbody>
            {items.map(l => (
              <tr key={l.id}>
                <td>{l.id}</td>
                <td>{l.employee?.fullName}</td>
                <td>{l.startDate}</td>
                <td>{l.endDate}</td>
                <td>{l.reason}</td>
                <td><span className={`badge ${l.status}`}>{l.status}</span></td>
                {showActions && (
                  <td className="actions">
                    {onApprove && <button className="btn" onClick={()=>onApprove(l.id)}>Approve</button>}
                    {onReject && <button className="btn" onClick={()=>onReject(l.id)} style={{background:'#dc3545'}}>Reject</button>}
                    {onDelete && <button className="btn" onClick={()=>onDelete(l.id)} style={{background:'#6c757d'}}>Delete</button>}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
        {items.length===0 && <p style={{marginTop:8}}>No records found.</p>}
      </div>
    )
  }
  