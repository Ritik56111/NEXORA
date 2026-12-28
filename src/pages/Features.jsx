import { motion } from 'framer-motion'
import { Workflow, Sparkles, BarChart3, ShieldCheck, Users, CalendarCheck, Zap, Layers3 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { Eyebrow, PrimaryButton } from '../components/Ui'
const items = [
 [Workflow,'Connected workflows','Bring repeatable processes, tasks and handoffs into one simple flow.'],
 [Sparkles,'AI assistance','Get a head start on summaries, ideas and everyday admin.'],
 [BarChart3,'Live insights','Understand project health and progress with clear visual reporting.'],
 [Users,'Team collaboration','Keep conversations, decisions and ownership close to the work.'],
 [CalendarCheck,'Planning that adapts','Balance priorities and timelines as projects evolve.'],
 [ShieldCheck,'Thoughtful security','Build good habits around access, visibility and team permissions.'],
]
export default function Features(){return <main className="page-glow min-h-screen"><section className="section-wrap py-20 sm:py-28"><div className="mx-auto max-w-3xl text-center"><Eyebrow>Powerful, without the complexity</Eyebrow><h1 className="display-font mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">The tools to do <span className="gradient-text">your best work.</span></h1><p className="mt-6 text-lg leading-8 text-slate-400">Everything your team needs to stay organized, work together and keep moving forward.</p></div><div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">{items.map(([Icon,title,desc],i)=><motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.06}} key={title} className="glass rounded-2xl p-7"><div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={23}/></div><h2 className="text-lg font-bold">{title}</h2><p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p></motion.article>)}</div></section><section className="section-wrap pb-24 text-center"><h2 className="display-font text-3xl font-extrabold">Make good work happen.</h2><p className="mt-3 text-slate-400">Bring your workflow into focus with NEXORA.</p><PrimaryButton className="mt-7"/></section></main>}