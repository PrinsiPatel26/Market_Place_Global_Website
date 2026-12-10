import { useEffect, useMemo, useState } from 'react'
import { Grid2X2, List, SlidersHorizontal, ChevronLeft, ChevronRight } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import ProductCard from '../components/common/ProductCard'
import { products, categories } from '../data/mockData'

export default function Marketplace() {
  const { t } = useTranslation()
  const [params] = useSearchParams()
  const [loading,setLoading] = useState(true)
  const [query,setQuery] = useState(params.get('q')||'')
  const [category,setCategory] = useState(params.get('category')||'')
  const [country,setCountry] = useState(params.get('country')||'')
  const [verified,setVerified] = useState(false)
  const [sort,setSort] = useState('relevance')
  const [view,setView] = useState('grid')
  useEffect(()=>{ const id=setTimeout(()=>setLoading(false),450); return ()=>clearTimeout(id)},[])
  const filtered = useMemo(()=>{
    let list=products.filter(p=>{
      const hay=`${p.name} ${p.company} ${p.country}`.toLowerCase()
      return (!query||hay.includes(query.toLowerCase())) && (!category||p.category===category) && (!country||p.country===country) && (!verified||p.verified)
    })
    if(sort==='price') list=[...list].sort((a,b)=>{
      const ap=parseFloat(a.price.replace(/[^0-9.]/g,''))||99999
      const bp=parseFloat(b.price.replace(/[^0-9.]/g,''))||99999
      return ap-bp
    })
    return list
  },[query,category,country,verified,sort])
  return (
    <>
      <section className="page-hero"><div className="container"><span className="eyebrow">TerraTrade Marketplace</span><h1>{t('marketplace.title')}</h1><p>{t('marketplace.subtitle')}</p></div></section>
      <section className="section" style={{paddingTop:28}}>
        <div className="container">
          <div className="filters">
            <input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search products or suppliers"/>
            <select className="field" value={category} onChange={e=>setCategory(e.target.value)}><option value="">All Categories</option>{categories.map(c=><option key={c[0]}>{c[0]}</option>)}</select>
            <select className="field" value={country} onChange={e=>setCountry(e.target.value)}><option value="">All Countries</option>{['India','Egypt','Ukraine'].map(c=><option key={c}>{c}</option>)}</select>
            <select className="field"><option>Any Supplier Type</option><option>Exporter</option><option>Manufacturer</option><option>Trader</option></select>
            <select className="field" value={sort} onChange={e=>setSort(e.target.value)}><option value="relevance">Relevance</option><option value="newest">Newest</option><option value="price">Lowest price</option></select>
          </div>
          <div className="toolbar"><label style={{fontSize:13,color:'var(--muted)'}}><input type="checkbox" checked={verified} onChange={e=>setVerified(e.target.checked)} /> Verified suppliers only</label><div className="view-toggle"><button className="icon-btn" aria-label="Grid view" onClick={()=>setView('grid')}><Grid2X2 size={17}/></button><button className="icon-btn" aria-label="List view" onClick={()=>setView('list')}><List size={17}/></button></div></div>
          {loading?<div className="empty-state">{t('marketplace.loading')}</div>:filtered.length?<div className={view==='grid'?'product-grid':'company-grid'}>{filtered.map(p=><ProductCard key={p.id} product={p}/>)}</div>:<div className="empty-state"><SlidersHorizontal style={{margin:'0 auto 12px'}}/><strong>{t('marketplace.empty')}</strong></div>}
          <div className="pagination"><button aria-label="Previous page"><ChevronLeft size={16}/></button><button style={{background:'var(--green)',color:'#fff'}}>1</button><button>2</button><button>3</button><button aria-label="Next page"><ChevronRight size={16}/></button></div>
        </div>
      </section>
    </>
  )
}
