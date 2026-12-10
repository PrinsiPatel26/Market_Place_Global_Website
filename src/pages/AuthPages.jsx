import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Sprout } from 'lucide-react'

export function LoginPage() {
  const navigate=useNavigate()
  const submit=e=>{e.preventDefault();localStorage.setItem('terratrade-demo-user','true');toast.success('Demo login successful');navigate('/dashboard')}
  return <section className="auth-page"><div className="auth-aside"><div><Sprout size={42}/><h2>Trade with confidence.</h2><p>Explore global agricultural opportunities in a clearly labeled demo environment.</p></div></div><div className="auth-main"><form className="auth-box form-card" onSubmit={submit}><Link className="logo" to="/"><span className="logo-mark"><Sprout size={20}/></span><span>TerraTrade</span></Link><h1>Welcome back</h1><p>Sign in to your demo TerraTrade workspace.</p><label>Email address<input className="field" type="email" required defaultValue="buyer@terratrade.demo"/></label><label style={{marginTop:12}}>Password<input className="field" type="password" required defaultValue="demo-access"/></label><div style={{display:'flex',justifyContent:'space-between',margin:'14px 0'}}><label><input type="checkbox"/> Remember me</label><Link className="text-link" to="/forgot-password">Forgot password?</Link></div><button className="btn btn-primary" style={{width:'100%'}}>Login in Demo Mode</button><p style={{textAlign:'center',marginTop:16}}>New to TerraTrade? <Link className="text-link" to="/register">Create account</Link></p></form></div></section>
}
export function RegisterPage() {
  const [step,setStep]=useState(1)
  const navigate=useNavigate()
  const next=e=>{e.preventDefault();if(step<7)setStep(step+1);else{localStorage.setItem('terratrade-demo-user','true');toast.success('Demo profile created');navigate('/dashboard')}}
  const titles=['Personal Information','Business Information','Business Type','Product Categories','Country and Location','Business Verification Documents','Complete Profile']
  return <section className="auth-page"><div className="auth-aside"><div><Sprout size={42}/><h2>Build your global business profile.</h2><p>Complete the guided demo onboarding flow.</p></div></div><div className="auth-main"><form className="auth-box form-card" onSubmit={next}><span className="eyebrow">Step {step} of 7</span><h1>{titles[step-1]}</h1>{step===1&&<div className="form-grid"><div><label>Full name<input className="field" required/></label></div><div><label>Email<input className="field" type="email" required/></label></div><div><label>Password<input className="field" type="password" required/></label></div><div><label>Phone<input className="field" required/></label></div></div>}{step===2&&<><label>Company name<input className="field" required/></label><label style={{marginTop:10}}>Business description<textarea className="field"/></label></>}{step===3&&<div className="form-grid">{['Buyer','Seller','Both','Farmer','Importer','Exporter','Trader','Company'].map(x=><label key={x}><input type="checkbox"/> {x}</label>)}</div>}{step===4&&<div className="form-grid">{['Grains','Spices','Oilseeds','Fruits','Equipment','Organic'].map(x=><label key={x}><input type="checkbox"/> {x}</label>)}</div>}{step===5&&<><label>Country<select className="field"><option>India</option><option>United Arab Emirates</option><option>Saudi Arabia</option></select></label><label style={{marginTop:10}}>City<input className="field" required/></label></>}{step===6&&<><label>Registration document<input className="field" type="file"/></label><label style={{marginTop:10}}>Tax / export document<input className="field" type="file"/></label><div className="notice" style={{marginTop:12}}>Documents are for UI preview only and are not uploaded or verified.</div></>}{step===7&&<div className="notice">Your demo profile is ready to explore. No real identity or business verification occurs.</div>}<div style={{display:'flex',justifyContent:'space-between',marginTop:18}}>{step>1?<button type="button" className="btn btn-outline" onClick={()=>setStep(step-1)}>Back</button>:<span/>}<button className="btn btn-primary">{step===7?'Complete Profile':'Continue'}</button></div></form></div></section>
}
export function PasswordPage({reset=false}) {
  const {token}=useParams();const navigate=useNavigate()
  return (
    <section className="auth-page">
      <div className="auth-aside"><div><h2>Secure account recovery.</h2><p>This is a mock password recovery interface.</p></div></div>
      <div className="auth-main">
        <form className="auth-box form-card" onSubmit={e=>{e.preventDefault();toast.success(reset?'Demo password reset complete':'Demo reset instructions displayed');navigate('/login')}}>
          <h1>{reset?'Reset Password':'Forgot Password'}</h1>
          {reset?<><label>New password<input className="field" type="password" required/></label><label style={{marginTop:12}}>Confirm password<input className="field" type="password" required/></label></>:<label>Email address<input className="field" type="email" required/></label>}
          <button className="btn btn-primary" style={{width:'100%',marginTop:16}}>Continue in Demo Mode</button>
        </form>
      </div>
    </section>
  )
}
