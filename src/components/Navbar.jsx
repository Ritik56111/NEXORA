import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X, Hexagon } from 'lucide-react'

const links = [
  ['Home', '/'], ['Features', '/features'], ['Pricing', '/pricing'],
  ['About', '/about'], ['Contact', '/contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const linkClass = ({ isActive }) => `text-sm transition hover:text-white ${isActive ? 'text-white' : 'text-slate-400'}`
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080b14]/85 backdrop-blur-xl">
      <nav className="section-wrap flex h-[76px] items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Hexagon size={21} /></span>
          <span className="display-font text-xl font-extrabold tracking-tight">NEXORA<span className="text-violet-400">.</span></span>
        </Link>
        <div className="hidden items-center gap-8 md:flex">
          {links.map(([label, path]) => <NavLink key={path} to={path} className={linkClass}>{label}</NavLink>)}
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <Link to="/login" className="px-3 py-2 text-sm text-slate-300 hover:text-white">Log in</Link>
          <Link to="/signup" className="rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:bg-violet-400">Start for free</Link>
        </div>
        <button aria-label="Toggle navigation" className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="border-t border-white/10 bg-[#0b1020] px-5 py-5 md:hidden">
        <div className="flex flex-col gap-5">{links.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setOpen(false)} className={linkClass}>{label}</NavLink>)}
          <div className="flex gap-3 border-t border-white/10 pt-4"><Link to="/login" onClick={() => setOpen(false)} className="py-2 text-sm text-slate-300">Log in</Link><Link to="/signup" onClick={() => setOpen(false)} className="rounded-xl bg-violet-500 px-4 py-2 text-sm font-semibold">Start for free</Link></div>
        </div>
      </div>}
    </header>
  )
}