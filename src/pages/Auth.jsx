import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Hexagon, Eye, EyeOff } from 'lucide-react'
import { api } from '../lib/api'

function Auth({ signup = false }) {
  const [show, setShow] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const nav = useNavigate()
  async function submit(e) {
    e.preventDefault(); setError(''); setLoading(true)
    try {
      const result = await api(`/auth/${signup ? 'signup' : 'login'}`, { method: 'POST', body: JSON.stringify({ name, email, password }) })
      localStorage.setItem('nexora_token', result.token)
      localStorage.setItem('nexora_user', JSON.stringify(result.user))
      nav('/dashboard')
    } catch (err) { setError(err.message) } finally { setLoading(false) }
  }
  return <main className="page-glow flex min-h-[75vh] items-center justify-center px-5 py-16"><div className="glass w-full max-w-md rounded-3xl p-7 sm:p-9"><Link to="/" className="mb-8 flex items-center justify-center gap-2 text-xl font-extrabold"><Hexagon className="text-violet-300"/> NEXORA<span className="text-violet-400">.</span></Link><h1 className="display-font text-center text-2xl font-extrabold">{signup ? 'Create your account' : 'Welcome back'}</h1><p className="mt-2 text-center text-sm text-slate-400">{signup ? 'Start making room for your best work.' : 'Log in to continue to your workspace.'}</p><form onSubmit={submit} className="mt-8 space-y-4">{signup && <label className="block text-sm text-slate-300">Full name<input required value={name} onChange={e=>setName(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 outline-none focus:border-violet-400" placeholder="Alex Morgan"/></label>}<label className="block text-sm text-slate-300">Email address<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 outline-none focus:border-violet-400" placeholder="you@company.com"/></label><label className="block text-sm text-slate-300">Password<div className="relative mt-2"><input required minLength={8} type={show?'text':'password'} value={password} onChange={e=>setPassword(e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 pr-12 outline-none focus:border-violet-400" placeholder="At least 8 characters"/><button type="button" onClick={()=>setShow(!show)} className="absolute right-3 top-3 text-slate-500">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></div></label>{error && <p className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}<button disabled={loading} className="w-full rounded-xl bg-violet-500 px-5 py-3 font-bold hover:bg-violet-400 disabled:opacity-60">{loading ? 'Please wait...' : signup ? 'Create account' : 'Log in'}</button></form><p className="mt-6 text-center text-sm text-slate-500">{signup?'Already have an account?':'New to NEXORA?'} <Link className="font-semibold text-violet-300 hover:text-violet-200" to={signup?'/login':'/signup'}>{signup?'Log in':'Create an account'}</Link></p><p className="mt-5 text-center text-[11px] leading-5 text-slate-600">Your account is stored securely in the connected NEXORA database.</p></div></main>
}
export function Login(){return <Auth/>}
export function Signup(){return <Auth signup/>}
