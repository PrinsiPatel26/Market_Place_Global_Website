import { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import toast from 'react-hot-toast'
import { products, companies, requirements } from '../data/mockData'

export function AdminHome(){const data=[{m:'Jan',users:120},{m:'Feb',users:180},{m:'Mar',users:260},{m:'Apr',users:340},{m:'May',users:410},{m:'Jun',users:520}];return <div className="dashboard-content"><h1>Administration overview</h1><div className="stats-grid">{[['Users','12,480'],['Pending Verifications','38'],['Products to Review','64'],['Open Reports','9']].map(([a,b])=><div className="metric-card" key={a}><span>{a}</span><strong>{b}</strong></div>)}</div><div className="panel" style={{marginTop:14,height:330}}><h3>Platform growth</h3><ResponsiveContainer width="100%" height="260"><LineChart data={data}><XAxis dataKey="m"/><YAxis/><Tooltip/><Line dataKey="users" stroke="#1e6847" strokeWidth={3}/></LineChart></ResponsiveContainer></div></div>}
export function AdminTable({type='users'}) {
  const [rows,setRows]=useState(type==='products'?products: type==='rfqs'?requirements: companies)
  const act=(action,row)=>{toast.success(`Demo ${action}: ${row.name||row.title||row.company}`)}
  return <div className="dashboard-content"><h1>{type==='rfqs'?'Buyer Requirements':type==='products'?'Product Moderation':type==='users'?'User Management':type.charAt(0).toUpperCase()+type.slice(1)}</h1><div className="panel" style={{marginTop:18}}><div className="table-wrap"><table><thead><tr><th>Name</th><th>Country / Category</th><th>Status</th><th>Action</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><strong>{r.name||r.title}</strong></td><td>{r.country||r.category}</td><td><span className="status">{r.verified===false?'Review':'Active'}</span></td><td><button className="btn btn-outline" onClick={()=>act('approved',r)}>Approve</button><button className="btn btn-outline" style={{marginLeft:6}} onClick={()=>act('rejected',r)}>Reject</button></td></tr>)}</tbody></table></div></div></div>
}
