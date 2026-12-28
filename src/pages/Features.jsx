import { motion } from 'framer-motion'
import { Workflow, Sparkles, BarChart3, Users, Zap, Layers3, Bell, ClipboardCheck, LineChart, LockKeyhole, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Eyebrow, PrimaryButton } from '../components/Ui'

const items = [
  [Workflow,'AI workflow automation','Build repeatable workflows and keep work moving.','/dashboard#automation','Open automation'],
  [Sparkles,'Smart workspace','Manage projects and tasks from one connected workspace.','/dashboard#workspace','Open workspace'],
  [BarChart3,'Live performance insights','See metrics calculated from your saved projects and tasks.','/dashboard#analytics','View analytics'],
  [Layers3,'Project management','Create, update and manage your project portfolio.','/dashboard#projects','Manage projects'],
  [Users,'Team collaboration','Review shared-workspace and team activity tools.','/dashboard#collaboration','Open collaboration'],
  [LineChart,'Performance tracking','Track task progress and completion from live records.','/dashboard#analytics','Track performance'],
  [ClipboardCheck,'Task management','Create tasks, set priority and update task status.','/dashboard#tasks','Manage tasks'],
  [Bell,'Notifications & alerts','View activity notifications created by workspace actions.','/dashboard#notifications','View notifications'],
  [LockKeyhole,'Account security','Manage your authenticated session and account access.','/dashboard#security','Account security'],
  [Zap,'Business reporting','Export a report generated from your saved workspace data.','/dashboard#reports','Open reports'],
]
const steps=[['01','Create a workspace','Sign up and create your first project.'],['02','Add and assign work','Create tasks, set priority and move work through its status.'],['03','Measure progress','Use live metrics and export a report from your saved data.']]
export default function Features(){
 return <main className="page-glow min-h-screen">
  <section className="section-wrap py-20 sm:py-28">
   <div className="mx-auto max-w-3xl text-center"><Eyebrow>NEXORA workspace modules</Eyebrow><h1 className="display-font mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">Tools that turn plans into <span className="gradient-text">real progress.</span></h1><p className="mt-6 text-lg leading-8 text-slate-400">Explore a module and jump directly into the workspace to use it with your own saved data.</p><div className="mt-8 flex flex-wrap justify-center gap-3"><PrimaryButton><Link to="/signup">Start with NEXORA</Link></PrimaryButton><Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-slate-200 hover:bg-white/5">Talk to our team <ArrowRight size={16}/></Link></div></div>
   <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {items.map(([Icon,title,desc,href,action],i)=><motion.article key={title} initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.035}} className="glass flex min-h-[260px] flex-col rounded-2xl p-7 transition hover:-translate-y-1 hover:border-violet-400/30">
      <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={23}/></div><h2 className="text-lg font-bold">{title}</h2><p className="mt-3 flex-1 text-sm leading-6 text-slate-400">{desc}</p><Link to={href} className="mt-6 inline-flex w-fit items-center gap-2 rounded-xl bg-violet-500/15 px-4 py-2.5 text-sm font-bold text-violet-200 transition hover:bg-violet-500 hover:text-white">{action}<ArrowRight size={15}/></Link>
    </motion.article>)}
   </div>
  </section>
  <section className="section-wrap pb-24"><div className="mx-auto max-w-3xl text-center"><Eyebrow>How NEXORA works</Eyebrow><h2 className="display-font mt-5 text-3xl font-extrabold sm:text-4xl">From first project to measurable progress.</h2></div><div className="mt-12 grid gap-4 md:grid-cols-3">{steps.map(([n,t,d])=><div key={n} className="glass rounded-2xl p-7"><span className="text-sm font-extrabold tracking-widest text-violet-300">{n}</span><h3 className="mt-5 text-xl font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{d}</p></div>)}</div></section>
 </main>
}
