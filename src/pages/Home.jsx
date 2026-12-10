import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Search, BadgeCheck, Globe2, Sprout, Truck, Building2, ShieldCheck, Handshake } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router-dom'
import ProductCard from '../components/common/ProductCard'
import { categories, products, requirements } from '../data/mockData'

export default function Home() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [query,setQuery] = useState('')
  const search = (e) => { e.preventDefault(); navigate(`/marketplace?q=${encodeURIComponent(query)}`) }
  const countries = [['🇮🇳','India','8,420'],['🇦🇪','UAE','3,280'],['🇸🇦','Saudi Arabia','2,940'],['🇺🇸','USA','4,510'],['🇬🇧','United Kingdom','2,260'],['🇩🇪','Germany','3,740'],['🇧🇩','Bangladesh','1,980'],['🇻🇳','Vietnam','2,120'],['🇦🇺','Australia','1,760'],['🇳🇱','Netherlands','2,680']]
  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.7}}>
            <span className="eyebrow" style={{color:'#bcd8c8'}}>{t('hero.eyebrow')}</span>
            <h1>{t('hero.title')}</h1><p>{t('hero.subtitle')}</p>
            <div className="hero-actions"><Link className="btn btn-light" to="/marketplace">{t('hero.explore')} <ArrowRight size={16}/></Link><Link className="btn btn-primary" to="/register">{t('hero.join')}</Link></div>
          </motion.div>
          <motion.div className="hero-stats" initial={{opacity:0,x:30}} animate={{opacity:1,x:0}} transition={{duration:.7,delay:.15}}>
            <div className="stat-card"><strong>180+</strong><span>{t('stats.network')}</span></div><div className="stat-card"><strong>10</strong><span>{t('stats.categories')}</span></div><div className="stat-card"><strong>24K+</strong><span>{t('stats.opportunities')}</span></div><div className="stat-card"><strong>12K+</strong><span>{t('stats.profiles')}</span></div>
          </motion.div>
        </div>
      </section>
      <form className="search-panel" onSubmit={search}>
        <div className="search-grid">
          <div className="input-wrap"><Search size={18}/><input className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('search.placeholder')}/></div>
          <select className="field" aria-label={t('search.category')}><option>{t('search.category')}</option>{categories.map(c=> <option key={c[0]}>{c[0]}</option>)}</select>
          <select className="field" aria-label={t('search.country')}><option>{t('search.country')}</option>{countries.map(c=> <option key={c[1]}>{c[1]}</option>)}</select>
          <button className="btn btn-primary" type="submit">{t('search.button')}</button>
        </div>
      </form>
      <section className="section"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">Discover</span><h2>{t('sections.categories')}</h2></div><Link className="text-link" to="/marketplace">{t('common.viewAll')} <ArrowRight size={16}/></Link></div>
        <div className="category-grid">{categories.map(([name,image,count])=><motion.div whileHover={{y:-4}} key={name}><Link className="category-card" to={`/marketplace?category=${encodeURIComponent(name)}`}><img src={image} alt="" loading="lazy"/><div className="category-body"><h3>{name}</h3><p>{count} products</p></div></Link></motion.div>)}</div>
      </div></section>
      <section className="section section-soft"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">{t('common.featured')}</span><h2>{t('sections.products')}</h2></div><Link className="text-link" to="/marketplace">{t('common.viewAll')} <ArrowRight size={16}/></Link></div>
        <div className="product-grid">{products.slice(0,8).map(p=><ProductCard key={p.id} product={p}/>)}</div>
      </div></section>
      <section className="section"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">International network</span><h2>{t('sections.trade')}</h2></div></div>
        <div className="trade-grid">{countries.map(([flag,name,count])=><Link className="trade-card" key={name} to={`/marketplace?country=${encodeURIComponent(name)}`}><span style={{fontSize:24}}>{flag}</span><strong>{name}</strong><span style={{fontSize:11,color:'var(--muted)'}}>{count} products</span></Link>)}</div>
      </div></section>
      <section className="section section-soft"><div className="container">
        <div className="section-heading" style={{justifyContent:'center',textAlign:'center'}}><div><span className="eyebrow">Simple & secure</span><h2>{t('sections.works')}</h2></div></div>
        <div className="steps">{[
          [Building2,'Create Your Business Profile'],[Globe2,'Discover Global Buyers and Sellers'],[Handshake,'Connect and Negotiate Directly'],[Truck,'Grow Your International Trade']
        ].map(([Icon,title],i)=><motion.div className="step" key={title} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="step-icon"><Icon size={24}/></div><h3>{i+1}. {title}</h3><p>Build verified business relationships with clear product and trade information.</p></motion.div>)}</div>
      </div></section>
      <section className="section"><div className="container">
        <div className="section-heading"><div><span className="eyebrow">Live opportunities</span><h2>{t('sections.requirements')}</h2></div><Link className="text-link" to="/rfq">{t('common.viewAll')} <ArrowRight size={16}/></Link></div>
        <div className="table-wrap"><table><thead><tr><th>Requirement</th><th>Buyer country</th><th>Quantity</th><th>Target price</th><th>Status</th><th></th></tr></thead><tbody>{requirements.map(r=><tr key={r.id}><td><strong>{r.title}</strong></td><td>{r.flag} {r.country}</td><td>{r.quantity}</td><td>{r.target}</td><td><span className={`status ${r.status==='Open'?'':'pending'}`}>{r.status}</span></td><td><Link className="text-link" to={`/rfq/${r.id}`}>View <ArrowRight size={14}/></Link></td></tr>)}</tbody></table></div>
      </div></section>
      <section className="section section-soft"><div className="container"><div className="cta-band"><div><span className="eyebrow" style={{color:'#bcd8c8'}}>Grow worldwide</span><h2>{t('sections.import')}</h2><p>Search verified suppliers and submit import enquiries.</p></div><div style={{display:'flex',gap:10}}><Link className="btn btn-light" to="/import">Explore Import</Link><Link className="btn btn-primary" style={{border:'1px solid rgba(255,255,255,.25)'}} to="/export">Find International Buyers</Link></div></div></div></section>
    </>
  )
}
