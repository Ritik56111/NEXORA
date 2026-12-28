import { motion } from 'framer-motion'
import {
  Workflow, Sparkles, BarChart3, ShieldCheck, Users, CalendarCheck,
  Zap, Layers3, Bell, ClipboardCheck, LineChart, LockKeyhole,
  ArrowRight, CheckCircle2, CircleHelp
} from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { Eyebrow, PrimaryButton } from '../components/Ui'

const items = [
  [Workflow, 'AI-powered workflow automation', 'Reduce repetitive admin with connected workflows that keep routine work moving and handoffs clear.'],
  [Sparkles, 'Smart workspace', 'Bring projects, priorities and the information your team needs into one focused workspace.'],
  [BarChart3, 'Real-time performance insights', 'See progress at a glance with clear project indicators and reporting views.'],
  [Layers3, 'Project management', 'Organize work into projects, track ownership and keep important milestones visible.'],
  [Users, 'Team collaboration', 'Give teammates a shared place to coordinate work, align on decisions and stay accountable.'],
  [LineChart, 'Performance tracking', 'Follow goals and delivery trends so teams can spot blockers and make informed decisions.'],
  [ClipboardCheck, 'Task management', 'Turn plans into actionable tasks, assign responsibility and monitor completion.'],
  [Bell, 'Notifications & alerts', 'Keep important updates visible and reduce the chance of missing a key follow-up.'],
  [LockKeyhole, 'Access-conscious security', 'Keep account access protected with authenticated sign-in and controlled application routes.'],
  [Zap, 'Business reporting', 'Bring project activity and operational updates together for easier reviews and planning.'],
]

const steps = [
  ['01', 'Bring work together', 'Create your workspace and bring projects, tasks and people into one place.'],
  ['02', 'Plan and collaborate', 'Set priorities, assign ownership and keep everyone aligned on the next step.'],
  ['03', 'Track what matters', 'Review progress and use clear insights to decide what needs attention.'],
]

const benefits = [
  'Less time spent switching between tools',
  'Clearer ownership across projects and tasks',
  'Better visibility into progress and priorities',
  'A consistent workspace that can grow with your team',
]

const faqs = [
  ['Who is NEXORA built for?', 'NEXORA is designed for individuals, teams and growing businesses that want a clearer way to organize projects and everyday work.'],
  ['Can I manage projects and tasks?', 'Yes. The current workspace supports creating, viewing and deleting projects after signing in.'],
  ['Does NEXORA include AI automation?', 'AI-powered assistance and workflow automation are part of the product direction. Availability depends on the modules enabled in the current release; this page does not imply every AI integration is already active.'],
  ['Is my dashboard data real?', 'Your account and project records use the connected backend. Any illustrative analytics or preview metrics are examples, not verified business results.'],
]

export default function Features() {
  return (
    <main className="page-glow min-h-screen">
      <section className="section-wrap py-20 sm:py-28">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>One workspace. More momentum.</Eyebrow>
          <h1 className="display-font mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">Everything you need to <span className="gradient-text">move work forward.</span></h1>
          <p className="mt-6 text-lg leading-8 text-slate-400">Plan projects, coordinate people and understand progress with a connected SaaS workspace built to make everyday work clearer.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <PrimaryButton>Start with NEXORA</PrimaryButton>
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-bold text-slate-200 transition hover:border-violet-300/50 hover:bg-white/5">Talk to our team <ArrowRight size={16}/></Link>
          </div>
          <p className="mt-4 text-xs text-slate-500">Explore the current product capabilities and planned modules below.</p>
        </div>
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(([Icon, title, desc], i) => (
            <motion.article initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.045}} key={title} className="glass rounded-2xl p-7 transition hover:-translate-y-1 hover:border-violet-400/30">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-violet-500/15 text-violet-300"><Icon size={23}/></div>
              <h2 className="text-lg font-bold">{title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-wrap pb-24">
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>A simpler way to work</Eyebrow>
          <h2 className="display-font mt-5 text-3xl font-extrabold sm:text-4xl">From scattered tasks to <span className="gradient-text">shared progress.</span></h2>
          <p className="mt-4 text-slate-400">A straightforward flow helps your team spend less energy coordinating and more time delivering.</p>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {steps.map(([number,title,desc],i) => <motion.div key={number} initial={{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass rounded-2xl p-7"><span className="text-sm font-extrabold tracking-widest text-violet-300">{number}</span><h3 className="mt-5 text-xl font-bold">{title}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p></motion.div>)}
        </div>
      </section>

      <section className="section-wrap pb-24">
        <div className="glass grid gap-10 rounded-3xl p-8 sm:p-12 md:grid-cols-2 md:items-center">
          <div><Eyebrow>Built for clarity</Eyebrow><h2 className="display-font mt-5 text-3xl font-extrabold sm:text-4xl">Make room for your team's best work.</h2><p className="mt-4 leading-7 text-slate-400">NEXORA brings structure to the day-to-day, so teams can see what matters and keep moving with confidence.</p></div>
          <ul className="space-y-4">{benefits.map(item=><li key={item} className="flex gap-3 text-sm text-slate-300"><CheckCircle2 className="mt-0.5 shrink-0 text-violet-300" size={18}/>{item}</li>)}</ul>
        </div>
      </section>

      <section className="section-wrap pb-24">
        <div className="mx-auto max-w-3xl text-center"><Eyebrow>Common questions</Eyebrow><h2 className="display-font mt-5 text-3xl font-extrabold sm:text-4xl">Good to know.</h2></div>
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {faqs.map(([question,answer])=><details key={question} className="glass group rounded-2xl p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-100"><span className="flex items-center gap-3"><CircleHelp size={18} className="shrink-0 text-violet-300"/>{question}</span><span className="text-xl text-violet-300 transition group-open:rotate-45">+</span></summary><p className="mt-4 pl-8 text-sm leading-6 text-slate-400">{answer}</p></details>)}
        </div>
      </section>

      <section className="section-wrap pb-24 text-center">
        <h2 className="display-font text-3xl font-extrabold sm:text-4xl">Ready to bring your work into focus?</h2>
        <p className="mt-3 text-slate-400">Start building a more organized way to work with NEXORA.</p>
        <PrimaryButton className="mt-7">Create your workspace</PrimaryButton>
      </section>
    </main>
  )
}
