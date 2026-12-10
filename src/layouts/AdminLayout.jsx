import { Outlet, NavLink, Link } from 'react-router-dom'
import { LayoutDashboard, Users, BadgeCheck, Package, ClipboardList, Mail, Flag, CreditCard, ReceiptText, ChartNoAxesCombined, Settings, Sprout } from 'lucide-react'

export default function AdminLayout() {
  const items=[['/admin','Overview',LayoutDashboard],['/admin/users','User Management',Users],['/admin/verification','Company Verification',BadgeCheck],['/admin/products','Product Moderation',Package],['/admin/rfqs','Buyer Requirements',ClipboardList],['/admin/enquiries','Enquiry Management',Mail],['/admin/reports','Reported Accounts',Flag],['/admin/subscriptions','Subscriptions',CreditCard],['/admin/payments','Payment Records',ReceiptText],['/admin/analytics','Analytics',ChartNoAxesCombined],['/admin/settings','Settings',Settings]]
  return <div className="dashboard-shell"><aside className="dashboard-sidebar"><Link className="logo" to="/"><span className="logo-mark"><Sprout size={20}/></span><span>Admin</span></Link><nav>{items.map(([path,label,Icon])=> <NavLink key={path} to={path} end={path==='/admin'} className={({isActive})=>`side-link ${isActive?'active':''}`}><Icon size={17}/><span>{label}</span></NavLink>)}</nav></aside><div className="dashboard-main"><header className="dashboard-top"><strong>TerraTrade Administration</strong><span className="status pending">Demo admin</span></header><Outlet/></div></div>
}
