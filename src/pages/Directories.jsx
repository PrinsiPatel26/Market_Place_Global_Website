import { useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { BadgeCheck, MapPin, ArrowRight } from 'lucide-react'
import toast from 'react-hot-toast'
import { companies } from '../data/mockData'

export function Directory({ type='buyers' }) {
  const [query,setQuery]=useState('')
  const [country,setCountry]=useState('')
  const [verified,setVerified]=useState(false)
  const isBuyer=type==='buyers'
  const list=useMemo(()=>companies.filter(c=>{
    const hay=`${c.name} ${c.city} ${c.description}`.toLowerCase()
    return (!query||hay.includes(query.toLowerCase())) && (!country||c.country===country) && (!verified||c.verified)
  }),[query,country,verified])
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Global business network</span><h1>{isBuyer?'Verified Buyer Directory':'Global Supplier Directory'}</h1><p>{isBuyer?'Discover companies actively sourcing agricultural products.':'Find export-ready suppliers and manufacturers worldwide.'}</p></div></section>
      <section className="section"><div className="container">
        <div className="filters">
          <input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder={isBuyer?'Search buyers':'Search suppliers'}/>
          <select className="field" value={country} onChange={e=>setCountry(e.target.value)}><option value="">All Countries</option><option>India</option><option>Egypt</option><option>Germany</option><option>UAE</option></select>
          <select className="field"><option>All Industries</option><option>Agriculture</option><option>Food Processing</option><option>Wholesale</option></select>
          <select className="field"><option>Product Interest</option><option>Rice</option><option>Spices</option><option>Oilseeds</option></select>
          <label className="field" style={{display:'flex',alignItems:'center',gap:8}}><input type="checkbox" checked={verified} onChange={e=>setVerified(e.target.checked)}/> Verified only</label>
        </div>
        <div className="company-grid">{list.map(c=><article className="company-card" key={c.id}><div className="company-logo">{c.name.slice(0,2).toUpperCase()}</div><h3>{c.name}</h3><div className="verified"><BadgeCheck size={14}/> Verified company</div><p><MapPin size={13}/> {c.flag} {c.city}, {c.country}</p><p>{c.description}</p><div style={{display:'flex',gap:8}}><Link className="btn btn-outline" to={`/${type}/${c.id}`}>View Profile</Link><button className="btn btn-primary" onClick={()=>toast.success('Demo contact request opened')}>Contact</button></div></article>)}</div>
      </div></section>
    </>
  )
}

export function CompanyDetail({ type='sellers' }) {
  const { id }=useParams()
  const company=companies.find(c=>c.id===id)||companies[0]
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">{type==='sellers'?'Supplier profile':'Buyer profile'}</span><h1>{company.name}</h1><p>{company.flag} {company.city}, {company.country}</p></div></section>
      <section className="section"><div className="container detail-grid">
        <div><div className="form-card"><h2>Company overview</h2><p style={{color:'var(--muted)',lineHeight:1.8}}>{company.description} The profile is illustrative demo data and should be used only for interface and trade workflow evaluation.</p><h3>Business information</h3><div className="spec-grid"><div><span>Business type</span><strong>{company.type}</strong></div><div><span>Established</span><strong>2019</strong></div><div><span>Employees</span><strong>51–200</strong></div><div><span>Markets</span><strong>Middle East · Europe · Asia</strong></div></div></div></div>
        <aside><div className="form-card"><div className="verified"><BadgeCheck/> Verified company status</div><p style={{fontSize:13,color:'var(--muted)'}}>Verification shown here is demo content, not a guarantee.</p><button className="btn btn-primary" style={{width:'100%'}} onClick={()=>toast.success('Demo business enquiry opened')}>Send Business Enquiry</button></div></aside>
      </div></section>
    </>
  )
}
