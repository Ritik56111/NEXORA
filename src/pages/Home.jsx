
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Zap, ShieldCheck, Workflow, BarChart3, Sparkles, CirclePlay, Users, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import SectionHeading from '../components/SectionHeading'
import { PrimaryButton, Eyebrow } from '../components/Ui'

const features = [
  { icon: Workflow, title: 'Workflows that flow', text: 'Bring projects, people and processes into one clear workspace.' },
  { icon: Sparkles, title: 'AI, built into your day', text: 'Turn busywork into momentum with helpful intelligent automation.' },
  { icon: BarChart3, title: 'Clarity at every level', text: 'See progress, spot bottlenecks and make confident decisions.' },
]

function DashboardPreview() {
  return (
    <div className="glass relative mx-auto max-w-[850px] rounded-2xl p-2 shadow-2xl shadow-violet-950/50 sm:p-3">
      <div className="flex items-center gap-2 border-b border-white/[.07] px-3 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
        <span className="ml-3 text-xs text-slate-500">app.nexora.example / workspace</span>
      </div>

      <div className="grid min-h-[310px] grid-cols-[115px_1fr] sm:grid-cols-[175px_1fr]">
        <aside className="border-r border-white/[.07] p-3 sm:p-4">
          <div className="mb-6 text-xs font-bold text-slate-300">WORKSPACE</div>
          {['Overview', 'My projects', 'Tasks', 'Calendar', 'Reports'].map((x, i) => (
            <div key={x} className={`mb-2 rounded-lg px-2 py-2 text-[10px] sm:text-xs ${i === 0 ? 'bg-violet-500/15 text-violet-200' : 'text-slate-500'}`}>
              {x}
            </div>
          ))}
        </aside>

        <div className="p-4 sm:p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] text-slate-500 sm:text-xs">MONDAY, MAY 20</p>
              <h3 className="mt-1 text-base font-bold sm:text-xl">Good morning, Alex 👋</h3>
            </div>
            <div className="rounded-lg bg-violet-500 px-2 py-2 text-[10px] font-semibold sm:px-3 sm:text-xs">+ New project</div>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
            {[['12', 'Active projects'], ['84%', 'Tasks done'], ['06', 'Due this week']].map(([n, l]) => (
              <div key={l} className="rounded-xl border border-white/[.07] bg-white/[.025] p-2 sm:p-3">
                <p className="text-base font-bold sm:text-xl">{n}</p>
                <p className="mt-1 text-[8px] text-slate-500 sm:text-[10px]">{l}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-white/[.07] bg-white/[.025] p-3">
            <div className="mb-3 flex justify-between text-xs">
              <b>Project progress</b>
              <span className="text-slate-500">This month</span>
            </div>
            {[['Website redesign', '82%', 'w-[82%]'], ['Mobile experience', '64%', 'w-[64%]'], ['Brand refresh', '45%', 'w-[45%]']].map(([n, v, w]) => (
              <div key={n} className="mb-3 last:mb-0">
                <div className="mb-1 flex justify-between text-[9px] text-slate-400 sm:text-xs">
                  <span>{n}</span>
                  <span>{v}</span>
                </div>
                <div className="h-1.5 rounded-full bg-slate-800">
                  <div className={`h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400 ${w}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Home() {
  return (
    <main>
      <section className="page-glow relative overflow-hidden pb-20 pt-20 sm:pt-28">
        <div className="grid-bg pointer-events-none absolute inset-0" />

        <div className="section-wrap relative text-center">
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <Eyebrow><span className="mr-1">✦</span> Introducing the future of teamwork</Eyebrow>
            <h1 className="display-font mx-auto mt-7 max-w-4xl text-4xl font-extrabold leading-[1.12] tracking-[-.045em] sm:text-6xl lg:text-7xl">
              Make room for <span className="gradient-text">your best</span> work.
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              NEXORA brings your projects, people and workflows together — so your team can spend less time managing work and more time making an impact.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton>Start building for free</PrimaryButton>
              <Link to="/features" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/5">
                <CirclePlay size={17} /> Explore features
              </Link>
            </div>
            <p className="mt-4 text-xs text-slate-600">No credit card required · Set up in minutes</p>
          </motion.div>
        </div>

        <div className="section-wrap relative mt-16">
          <DashboardPreview />
        </div>
      </section>

      <section className="section-wrap py-20">
        <p className="text-center text-xs font-semibold uppercase tracking-[.2em] text-slate-600">A better way to move forward</p>
        <div className="mt-8 grid grid-cols-2 gap-6 text-center text-sm font-bold text-slate-500 sm:grid-cols-4">
          <span>◈ NORTHSTAR</span><span>✳ vertex</span><span>◉ layers</span><span>⌘ orbit</span>
        </div>
      </section>

      <section className="section-wrap py-20">
        <SectionHeading eyebrow="One workspace. More possibilities." title="Everything clicks into place." description="A thoughtfully connected toolkit that helps your team stay focused, aligned and moving in the same direction." />
        <div className="grid gap-4 md:grid-cols-3">
          {features.map(({ icon: Icon, title, text }) => (
            <motion.div whileHover={{ y: -5 }} key={title} className="glass rounded-2xl p-7">
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl bg-violet-500/15 text-violet-300">
                <Icon size={23} />
              </div>
              <h3 className="text-lg font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
              <Link to="/features" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-300">
                Discover more <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section-wrap py-20">
        <div className="glass overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="grid items-center gap-10 md:grid-cols-2">
            <div>
              <Eyebrow>Built for momentum</Eyebrow>
              <h2 className="display-font mt-5 text-3xl font-extrabold leading-tight sm:text-4xl">
                Less busywork.<br /><span className="gradient-text">More big ideas.</span>
              </h2>
              <p className="mt-5 leading-7 text-slate-400">Give your team the visibility and breathing room to do meaningful work. NEXORA keeps the details connected while you focus on the bigger picture.</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-300">
                {['A shared view of what matters', 'Simple workflows that scale with you', 'Insights that make next steps clearer'].map(x => (
                  <li key={x} className="flex items-center gap-2"><Check size={16} className="text-emerald-400" />{x}</li>
                ))}
              </ul>
              <PrimaryButton className="mt-8">Find your flow</PrimaryButton>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[[Zap, 'Fast by design', 'Move from idea to action'], [ShieldCheck, 'Secure foundation', 'Keep work protected'], [Users, 'Team aligned', 'One source of truth'], [Clock3, 'Time reclaimed', 'Make space for focus']].map(([Icon, t, d]) => (
                <div key={t} className="rounded-2xl border border-white/[.07] bg-[#0b1020] p-5">
                  <Icon className="mb-5 text-violet-300" />
                  <h3 className="text-sm font-bold">{t}</h3>
                  <p className="mt-2 text-xs leading-5 text-slate-500">{d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-wrap py-20 text-center">
        <p className="text-xs font-bold uppercase tracking-[.2em] text-violet-300">Your next chapter starts here</p>
        <h2 className="display-font mx-auto mt-4 max-w-2xl text-3xl font-extrabold sm:text-5xl">
          Ready to make work feel <span className="gradient-text">different?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-slate-400">Bring your best people and biggest ideas into one place.</p>
        <PrimaryButton className="mt-8">Get started free</PrimaryButton>
      </section>
    </main>
  )
}
