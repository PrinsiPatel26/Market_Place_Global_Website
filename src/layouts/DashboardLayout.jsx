import { Outlet, NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Building2, Package, Plus, Search, ClipboardList, Mail, MessageCircle, FileText, Handshake, ShoppingBag, Heart, CreditCard, Settings, Sprout, Bell } from 'lucide-react'

export default function DashboardLayout() {
  const items=[
    ['/dashboard','Overview',LayoutDashboard],['/dashboard/company','My Company',Building2],['/dashboard/products','My Products',Package],['/dashboard/products/new','Add Product',Plus],['/marketplace','Browse Marketplace',Search],['/dashboard/requirements','My Requirements',ClipboardList],['/dashboard/enquiries','My Enquiries',Mail],['/dashboard/messages','Messages',MessageCircle],['/dashboard/quotations','Quotations',FileText],['/dashboard/deals','My Deals',Handshake],['/dashboard/orders','Orders',ShoppingBag],['/dashboard/wishlist','Wishlist',Heart],['/dashboard/membership','Membership',CreditCard],['/dashboard/settings','Settings',Settings]
  ]
  return <div className="dashboard-shell"><aside className="dashboard-sidebar"><Link className="logo" to="/"><span className="logo-mark"><Sprout size={20}/></span><span>TerraTrade</span></Link><nav>{items.map(([path,label,Icon])=> <NavLink key={path} to={path} end={path==='/dashboard'} className={({isActive})=>`side-link ${isActive?'active':''}`}><Icon size={17}/><span>{label}</span></NavLink>)}</nav></aside><div className="dashboard-main"><header className="dashboard-top"><strong>Business Dashboard</strong><div style={{display:'flex',alignItems:'center',gap:10}}><span className="status">Demo workspace</span><button className="icon-btn" aria-label="Notifications"><Bell size={17}/></button></div></header><Outlet/></div></div>
}
