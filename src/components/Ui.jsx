import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
export function PrimaryButton({ to = '/signup', children = 'Get started', className = '' }) {
  return <Link to={to} className={`inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/20 transition hover:-translate-y-0.5 hover:bg-violet-400 ${className}`}>{children}<ArrowRight size={16}/></Link>
}
export function Eyebrow({ children }) { return <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs font-semibold text-violet-200">{children}</span> }