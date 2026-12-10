import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import MainLayout from '../layouts/MainLayout'
import DashboardLayout from '../layouts/DashboardLayout'
import AdminLayout from '../layouts/AdminLayout'
import Home from '../pages/Home'
import Marketplace from '../pages/Marketplace'
import ProductDetail from '../pages/ProductDetail'
import { Directory, CompanyDetail } from '../pages/Directories'
import { ImportPage, ExportPage } from '../pages/TradePages'
import { RfqIndex, PostRequirement, RfqDetail } from '../pages/RfqPages'
import { LoginPage, RegisterPage, PasswordPage } from '../pages/AuthPages'
import { DashboardHome, DashboardGeneric, AddProduct, ChatPage } from '../pages/DashboardPages'
import { AdminHome, AdminTable } from '../pages/AdminPages'
import { InfoPage, PricingPage } from '../pages/InfoPages'
import NotFound from '../pages/NotFound'

function TitleManager(){
  const {pathname}=useLocation()
  useEffect(()=>{
    const names={ '/':'TerraTrade | Global Agriculture Marketplace','/marketplace':'Marketplace','/buyers':'Buyer Directory','/sellers':'Supplier Directory','/import':'Import','/export':'Export','/rfq':'RFQ Center','/login':'Login','/register':'Register','/dashboard':'Dashboard','/admin':'Admin'}
    const title=names[pathname]||'TerraTrade'
    document.title=title+' | TerraTrade'
  },[pathname])
  return null
}

export default function AppRoutes(){
  return <><TitleManager/><Routes>
    <Route element={<MainLayout/>}>
      <Route index element={<Home/>}/>
      <Route path="marketplace" element={<Marketplace/>}/>
      <Route path="products/:id" element={<ProductDetail/>}/>
      <Route path="buyers" element={<Directory type="buyers"/>}/>
      <Route path="buyers/:id" element={<CompanyDetail type="buyers"/>}/>
      <Route path="sellers" element={<Directory type="sellers"/>}/>
      <Route path="sellers/:id" element={<CompanyDetail type="sellers"/>}/>
      <Route path="import" element={<ImportPage/>}/>
      <Route path="export" element={<ExportPage/>}/>
      <Route path="rfq" element={<RfqIndex/>}/>
      <Route path="rfq/post" element={<PostRequirement/>}/>
      <Route path="rfq/:id" element={<RfqDetail/>}/>
      <Route path="login" element={<LoginPage/>}/>
      <Route path="register" element={<RegisterPage/>}/>
      <Route path="forgot-password" element={<PasswordPage/>}/>
      <Route path="reset-password/:token" element={<PasswordPage reset/>}/>
      <Route path="pricing" element={<PricingPage/>}/>
      <Route path="membership" element={<PricingPage/>}/>
      <Route path="about" element={<InfoPage type="about"/>}/>
      <Route path="contact" element={<InfoPage type="contact"/>}/>
      <Route path="faq" element={<InfoPage type="faq"/>}/>
      <Route path="help" element={<InfoPage type="help"/>}/>
      <Route path="privacy" element={<InfoPage type="privacy"/>}/>
      <Route path="terms" element={<InfoPage type="terms"/>}/>
      <Route path="cookies" element={<InfoPage type="cookies"/>}/>
      <Route path="verification" element={<InfoPage type="verification"/>}/>
      <Route path="business-verification" element={<InfoPage type="verification"/>}/>
      <Route path="global-trade-guide" element={<InfoPage type="global-trade-guide"/>}/>
      <Route path="*" element={<NotFound/>}/>
    </Route>
    <Route path="/dashboard" element={<DashboardLayout/>}>
      <Route index element={<DashboardHome/>}/>
      <Route path="company" element={<DashboardGeneric type="company"/>}/>
      <Route path="products" element={<DashboardGeneric type="products"/>}/>
      <Route path="products/new" element={<AddProduct/>}/>
      <Route path="requirements" element={<DashboardGeneric type="requirements"/>}/>
      <Route path="enquiries" element={<DashboardGeneric type="enquiries"/>}/>
      <Route path="messages" element={<ChatPage/>}/>
      <Route path="quotations" element={<DashboardGeneric type="quotations"/>}/>
      <Route path="deals" element={<DashboardGeneric type="deals"/>}/>
      <Route path="orders" element={<DashboardGeneric type="orders"/>}/>
      <Route path="wishlist" element={<DashboardGeneric type="wishlist"/>}/>
      <Route path="membership" element={<PricingPage/>}/>
      <Route path="settings" element={<InfoPage type="about"/>}/>
    </Route>
    <Route path="/admin" element={<AdminLayout/>}>
      <Route index element={<AdminHome/>}/>
      <Route path="users" element={<AdminTable type="users"/>}/>
      <Route path="verification" element={<AdminTable type="verification"/>}/>
      <Route path="products" element={<AdminTable type="products"/>}/>
      <Route path="rfqs" element={<AdminTable type="rfqs"/>}/>
      <Route path="enquiries" element={<AdminTable type="enquiries"/>}/>
      <Route path="reports" element={<AdminTable type="reports"/>}/>
      <Route path="subscriptions" element={<AdminTable type="subscriptions"/>}/>
      <Route path="payments" element={<AdminTable type="payments"/>}/>
      <Route path="analytics" element={<AdminHome/>}/>
      <Route path="settings" element={<AdminHome/>}/>
    </Route>
  </Routes></>
}
