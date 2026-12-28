import { Link } from 'react-router-dom'
import { Hexagon, ArrowUpRight } from 'lucide-react'
export default function Footer() {
  return <footer className="border-t border-white/[.07] bg-[#070910]">
    <div className="section-wrap grid gap-10 py-12 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
      <div><Link to="/" className="display-font flex items-center gap-2 text-xl font-extrabold"><Hexagon className="text-violet-400" /> NEXORA<span className="text-violet-400">.</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">A calmer, smarter workspace for teams building what comes next.</p></div>
      <div><h4 className="mb-4 text-sm font-semibold text-white">Explore</h4><div className="flex flex-col gap-3 text-sm text-slate-500"><Link to="/features" className="hover:text-white">Features</Link><Link to="/pricing" className="hover:text-white">Pricing</Link><Link to="/about" className="hover:text-white">About us</Link></div></div>
      <div><h4 className="mb-4 text-sm font-semibold text-white">Resources</h4><div className="flex flex-col gap-3 text-sm text-slate-500"><a href="#faq" className="hover:text-white">Help center</a><a href="#updates" className="hover:text-white">Product updates</a><a href="#community" className="hover:text-white">Community</a></div></div>
      <div><h4 className="mb-4 text-sm font-semibold text-white">Get in touch</h4><Link to="/contact" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">Contact our team <ArrowUpRight size={14}/></Link><p className="mt-3 text-sm text-slate-500">hello@nexora.example</p></div>
    </div>
    <div className="section-wrap flex flex-col justify-between gap-3 border-t border-white/[.06] py-5 text-xs text-slate-600 sm:flex-row"><span>© {new Date().getFullYear()} NEXORA. Demo brand for portfolio purposes.</span><span>Privacy · Terms · Security</span></div>
  </footer>
}