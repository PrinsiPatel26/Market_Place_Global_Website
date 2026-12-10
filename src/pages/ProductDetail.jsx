import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { BadgeCheck, MessageCircle, Building2, Heart, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import { products } from '../data/mockData'

export default function ProductDetail() {
  const { id } = useParams()
  const product=products.find(p=>p.id===id)||products[0]
  const [liked,setLiked]=useState(false)
  const submit=(e)=>{e.preventDefault();toast.success('Demo enquiry submitted. No real message was sent.') }
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">Product details</span><h1>{product.name}</h1><p>{product.category} · Origin: {product.country}</p></div></section>
      <section className="section"><div className="container detail-grid">
        <div>
          <div className="gallery"><img className="gallery-main" src={product.image} alt={product.name}/><div className="gallery-side"><img src={products[(products.indexOf(product)+1)%products.length].image} alt="Additional product view"/><img src={products[(products.indexOf(product)+2)%products.length].image} alt="Packaging view"/></div></div>
          <h2 className="detail-title">{product.name}</h2><div className="detail-price">{product.price}</div>
          <p style={{color:'var(--muted)',lineHeight:1.8}}>Premium agricultural commodity sourced from verified supply networks. The listing provides indicative specifications for trade discussions and is not a confirmed offer or export authorization.</p>
          <h3>Product specifications</h3>
          <div className="spec-grid"><div><span>Origin country</span><strong>{product.country}</strong></div><div><span>Available quantity</span><strong>{product.quantity}</strong></div><div><span>Minimum order</span><strong>{product.moq}</strong></div><div><span>Quality grade</span><strong>Export Grade A</strong></div><div><span>Packaging</span><strong>25 kg / 50 kg bags</strong></div><div><span>Certifications</span><strong>HACCP · ISO · Phytosanitary</strong></div><div><span>Harvest season</span><strong>2026 / 2027</strong></div><div><span>Shipping</span><strong>FOB / CIF available</strong></div></div>
          <h3 style={{marginTop:28}}>Related products</h3><div className="product-grid" style={{gridTemplateColumns:'repeat(3,1fr)'}}>{products.filter(p=>p.id!==product.id).slice(0,3).map(p=><Link className="product-card" key={p.id} to={`/products/${p.id}`}><img className="product-image" src={p.image} alt={p.name}/><div className="product-body"><h3>{p.name}</h3><div className="seller">{p.flag} {p.company}</div></div></Link>)}</div>
        </div>
        <aside>
          <div className="form-card"><div style={{display:'flex',alignItems:'center',gap:10}}><div className="company-logo"><Building2/></div><div><strong>{product.company}</strong><div className="verified"><BadgeCheck size={14}/> {product.verified?'Verified company':'Not verified'}</div></div></div><p style={{fontSize:13,color:'var(--muted)'}}>Member since 2019 · Typical response: within 4 hours</p><Link className="btn btn-outline" style={{width:'100%',marginBottom:8}} to={`/sellers/${product.company.toLowerCase().replaceAll(' ','-')}`}>View Company Profile</Link><button className="btn btn-primary" style={{width:'100%',marginBottom:8}} onClick={()=>toast.success('Demo chat opened')}><MessageCircle size={16}/> Start Chat</button><button className={`btn btn-outline ${liked?'wishlist active':''}`} style={{width:'100%'}} onClick={()=>setLiked(!liked)}><Heart size={16} fill={liked?'currentColor':'none'}/> Add to Wishlist</button></div>
          <form className="form-card" style={{marginTop:14}} onSubmit={submit}><h3>Send Enquiry</h3><label>Quantity<input className="field" name="quantity" required defaultValue={product.moq}/></label><label style={{marginTop:10}}>Destination country<input className="field" name="country" required placeholder="Your country"/></label><label style={{marginTop:10}}>Message<textarea className="field" name="message" required defaultValue={`I am interested in ${product.name}. Please share your offer.`}/></label><button className="btn btn-primary" style={{width:'100%',marginTop:12}}>Submit Demo Enquiry</button></form>
        </aside>
      </div></section>
    </>
  )
}
