import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Globe2, Menu, Search, X, Sprout } from 'lucide-react'

export default function MainLayout() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const changeLanguage = (lng) => { i18n.changeLanguage(lng); localStorage.setItem('terratrade-language', lng) }
  const links = [
    ['home','/'],['marketplace','/marketplace'],['buyers','/buyers'],['sellers','/sellers'],['import','/import'],['export','/export'],['about','/about']
  ]
  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span>{t('brandTag')}</span>
          <div className="topbar-actions"><Link to="/contact">Contact</Link><Link to="/login">{t('nav.login')}</Link>
            <select aria-label="Language" value={i18n.language} onChange={(e)=>changeLanguage(e.target.value)}><option value="en">English</option><option value="gu">ગુજરાતી</option><option value="hi">हिन्दी</option></select>
          </div>
        </div>
      </div>
      <header className="header">
        <nav className="container nav" aria-label="Primary navigation">
          <Link className="logo" to="/"><span className="logo-mark"><Sprout size={22}/></span><span>TerraTrade</span></Link>
          <div className="nav-links">{links.map(([key,path]) => <NavLink key={key} to={path} end={path==='/'}>{t(`nav.${key}`)}</NavLink>)}</div>
          <div className="nav-actions">
            <Link className="icon-btn" to="/marketplace" aria-label={t('nav.search')}><Search size={18}/></Link>
            <select className="icon-btn" style={{width:58,padding:0}} aria-label="Language" value={i18n.language} onChange={(e)=>changeLanguage(e.target.value)}><option value="en">EN</option><option value="gu">ગુ</option><option value="hi">हि</option></select>
            <Link className="login-link" to="/login">{t('nav.login')}</Link>
            <Link className="btn btn-primary" to="/register">{t('nav.join')}</Link>
            <button className="icon-btn mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
          </div>
          {open && <div className="mobile-menu">{links.map(([key,path]) => <NavLink key={key} to={path} end={path==='/'} onClick={()=>setOpen(false)}>{t(`nav.${key}`)}</NavLink>)}</div>}
        </nav>
      </header>
      <main><Outlet /></main>
      <footer className="footer">
        <div className="container footer-grid">
          <div><Link className="logo" style={{color:'#fff',marginBottom:14}} to="/"><span className="logo-mark" style={{background:'#269b68'}}><Sprout size={22}/></span><span>TerraTrade</span></Link><p style={{color:'#b7c7bd',fontSize:13,maxWidth:290}}>{t('footer.description')}</p></div>
          <div><h4>{t('footer.platform')}</h4><Link to="/marketplace">Marketplace</Link><Link to="/buyers">Buyer Directory</Link><Link to="/sellers">Supplier Directory</Link><Link to="/rfq">RFQ Center</Link></div>
          <div><h4>{t('footer.company')}</h4><Link to="/about">About Us</Link><Link to="/pricing">Membership</Link><Link to="/contact">Contact</Link><Link to="/global-trade-guide">Global Trade Guide</Link></div>
          <div><h4>{t('footer.support')}</h4><Link to="/faq">FAQ</Link><Link to="/help">Help Center</Link><Link to="/privacy">Privacy Policy</Link><Link to="/terms">Terms & Conditions</Link></div>
        </div>
        <div className="container footer-bottom"><span>{t('footer.rights')}</span><span>{t('footer.demo')} · <Link to="/cookies">Cookie Policy</Link></span></div>
      </footer>
    </>
  )
}
