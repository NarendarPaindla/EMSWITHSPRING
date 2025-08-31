export default function Pagination({ number=0, totalPages=1, size=10, onPage, onSize }) {
    if (totalPages <= 1) return null
    const prev = () => number>0 && onPage(number-1)
    const next = () => number<totalPages-1 && onPage(number+1)
    const around = [number-1, number, number+1].filter(p => p>=0 && p<totalPages)
  
    return (
      <div className="pagination">
        <button className="page-btn" onClick={prev} disabled={number===0}>Prev</button>
        {around.map(p => (
          <button key={p} className={`page-btn ${p===number?'active':''}`} onClick={()=>onPage(p)}>
            {p+1}
          </button>
        ))}
        <button className="page-btn" onClick={next} disabled={number===totalPages-1}>Next</button>
        <span className="page-size">
          <select value={size} onChange={e=>onSize(Number(e.target.value))}>
            {[5,10,15,20,25,50].map(s => <option key={s} value={s}>{s}/page</option>)}
          </select>
        </span>
      </div>
    )
  }
  