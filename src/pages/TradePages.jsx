import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Globe2, Ship } from 'lucide-react'
import toast from 'react-hot-toast'
import ProductCard from '../components/common/ProductCard'
import { products, requirements } from '../data/mockData'

export function ImportPage() {
  const submit=e=>{e.preventDefault();toast.success('Demo import enquiry submitted')}
  return <><section className="page-hero"><div className="container"><span className="eyebrow">International sourcing</span><h1>Source Agricultural Products Globally</h1><p>Compare origin markets, suppliers and import opportunities.</p></div></section><section className="section"><div className="container detail-grid"><div><h2>Featured import products</h2><div className="product-grid" style={{gridTemplateColumns:'repeat(2,1fr)'}}>{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></div><aside><form className="form-card" onSubmit={submit}><h3>Import Enquiry</h3><label>Product name<input className="field" required placeholder="e.g. Basmati Rice"/></label><label style={{marginTop:10}}>Destination country<input className="field" required placeholder="Country"/></label><label style={{marginTop:10}}>Origin preference<input className="field" placeholder="Preferred origin"/></label><label style={{marginTop:10}}>Quantity<textarea className="field" required placeholder="Quantity and packaging"/></label><button className="btn btn-primary" style={{width:'100%',marginTop:12}}>Submit Import Enquiry</button></form></aside></div></section></>
}
export function ExportPage() {
  return <><section className="page-hero"><div className="container"><span className="eyebrow">Export opportunities</span><h1>Find International Buyers for Your Agricultural Products.</h1><p>Explore export-ready categories and active sourcing requirements.</p></div></section><section className="section"><div className="container"><div className="cta-band" style={{marginBottom:28}}><div><h2>Ready to reach global buyers?</h2><p>Open a demo seller profile and prepare your export catalog.</p></div><Link className="btn btn-light" to="/register">Become a Seller</Link></div><div className="product-grid">{products.slice(0,4).map(p=><ProductCard key={p.id} product={p}/>)}</div></div></section></>
}
