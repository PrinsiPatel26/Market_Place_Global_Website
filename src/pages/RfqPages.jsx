import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Upload, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { requirements } from '../data/mockData'

export function RfqIndex() {
  const [list,setList]=useState(()=>JSON.parse(localStorage.getItem('terratrade-rfqs')||'null')||requirements)
  const [query,setQuery]=useState('')
  const [status,setStatus]=useState('')
  const filtered=list.filter(r=>(!query||r.title.toLowerCase().includes(query.toLowerCase()))&&(!status||r.status===status))
  return (
    <>
      <section className="page-hero"><div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'end'}}><div><span className="eyebrow">Request for quotation</span><h1>Buyer Requirements</h1><p>Browse sourcing requirements and submit a quotation.</p></div><Link className="btn btn-primary" to="/rfq/post">Post Requirement</Link></div></section>
      <section className="section"><div className="container">
        <div className="filters">
          <input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search requirements"/>
          <select className="field"><option>All Categories</option><option>Grains</option><option>Spices</option></select>
          <select className="field"><option>All Destinations</option><option>Middle East</option><option>Europe</option></select>
          <select className="field" value={status} onChange={e=>setStatus(e.target.value)}><option value="">Any Status</option><option>Open</option><option>Quotation Received</option><option>Under Negotiation</option></select>
          <button className="btn btn-outline" onClick={()=>toast.success(`${filtered.length} requirements prepared for export in demo mode`)}><Upload size={16}/> Export List</button>
        </div>
        {filtered.length?<div className="company-grid">{filtered.map(r=><article className="company-card" key={r.id}><span className={`status ${r.status==='Open'?'':'pending'}`}>{r.status}</span><h3>{r.title}</h3><p>{r.flag} Buyer in {r.country}</p><div className="spec-grid"><div><span>Quantity</span><strong>{r.quantity}</strong></div><div><span>Target</span><strong>{r.target}</strong></div></div><Link className="text-link" style={{marginTop:16}} to={`/rfq/${r.id}`}>View requirement <ArrowRight size={15}/></Link></article>)}</div>:<div className="empty-state">No requirements match the selected filters.</div>}
      </div></section>
    </>
  )
}
export function PostRequirement() {
  const submit=e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));const list=JSON.parse(localStorage.getItem('terratrade-rfqs')||'[]');const item={id:`rfq-${Date.now()}`,title:data.product,country:data.destination,flag:'🌐',quantity:data.quantity,status:'Open',target:data.price||'Negotiable',deadline:data.timeline};list.push(item);localStorage.setItem('terratrade-rfqs',JSON.stringify(list));toast.success('Demo requirement saved')}
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Post requirement</span><h1>Create an RFQ</h1><p>Your requirement will be stored only in this demo browser.</p></div></section><section className="section"><div className="container" style={{maxWidth:850}}><form className="form-card" onSubmit={submit}><div className="form-grid"><div><label>Product name<input className="field" name="product" required/></label></div><div><label>Category<select className="field" name="category"><option>Grains & Cereals</option><option>Spices</option><option>Oilseeds</option></select></label></div><div><label>Required quantity<input className="field" name="quantity" required/></label></div><div><label>Measurement unit<select className="field" name="unit"><option>Metric Ton</option><option>Kilogram</option><option>Container</option></select></label></div><div><label>Destination country<input className="field" name="destination" required/></label></div><div><label>Target price<input className="field" name="price" placeholder="Optional"/></label></div><div><label>Delivery timeline<input className="field" name="timeline" placeholder="e.g. 30–45 days"/></label></div><div><label>Packaging<input className="field" name="packaging"/></label></div><div className="full"><label>Additional information<textarea className="field" name="info"/></label></div><div className="full"><label>Reference image or document<input className="field" type="file"/></label></div><div className="full"><button className="btn btn-primary">Post Demo Requirement</button></div></div></form></div></section></>
}
export function RfqDetail() {
  const {id}=useParams();const local=JSON.parse(localStorage.getItem('terratrade-rfqs')||'[]');const r=[...requirements,...local].find(x=>x.id===id)||requirements[0]
  const submit=e=>{e.preventDefault();toast.success('Demo quotation submitted')}
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Requirement {r.id}</span><h1>{r.title}</h1><p>{r.flag} Buyer in {r.country}</p></div></section><section className="section"><div className="container detail-grid"><div className="form-card"><h2>Requirement details</h2><div className="spec-grid"><div><span>Quantity</span><strong>{r.quantity}</strong></div><div><span>Target price</span><strong>{r.target}</strong></div><div><span>Status</span><strong>{r.status}</strong></div><div><span>Delivery deadline</span><strong>{r.deadline||'To be confirmed'}</strong></div></div><h3>Additional information</h3><p style={{color:'var(--muted)',lineHeight:1.7}}>Buyer requests export-grade packaging, shipment documentation and a clear unit price valid for 30 days. This is mock trade data.</p></div><form className="form-card" onSubmit={submit}><h3>Send quotation</h3><label>Unit price<input className="field" required/></label><label style={{marginTop:10}}>Currency<select className="field"><option>USD</option><option>EUR</option><option>INR</option></select></label><label style={{marginTop:10}}>Delivery terms<select className="field"><option>FOB</option><option>CIF</option><option>CFR</option></select></label><label style={{marginTop:10}}>Validity date<input className="field" type="date"/></label><label style={{marginTop:10}}>Notes<textarea className="field"/></label><button className="btn btn-primary" style={{width:'100%',marginTop:12}}>Submit Demo Quotation</button></form></div></section></>
}
