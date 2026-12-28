import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FolderKanban, Plus, Trash2, LogOut, CheckCircle2, ListTodo, Bell, BarChart3, Check, Clock3 } from 'lucide-react'
import { api } from '../lib/api'

const inputClass = "mt-2 w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 text-sm text-white outline-none focus:border-violet-400"
export default function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('nexora_user') || 'null')
  const [projects, setProjects] = useState([])
  const [tasks, setTasks] = useState([])
  const [notifications, setNotifications] = useState([])
  const [analytics, setAnalytics] = useState(null)
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [taskTitle, setTaskTitle] = useState('')
  const [taskProject, setTaskProject] = useState('')
  const [taskPriority, setTaskPriority] = useState('medium')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [projectsLoading, setProjectsLoading] = useState(true)

  async function load() {
    setProjectsLoading(true)
    const results = await Promise.allSettled([
      api('/projects'),
      api('/tasks'),
      api('/notifications'),
      api('/analytics/overview')
    ])
    const [projectResult, taskResult, notificationResult, analyticsResult] = results
    if (projectResult.status === 'fulfilled') {
      const list = Array.isArray(projectResult.value.projects) ? projectResult.value.projects : []
      setProjects(list)
      setTaskProject(current => list.some(project => project._id === current) ? current : (list[0]?._id || ''))
    } else {
      setError('Projects could not be loaded: ' + projectResult.reason.message)
    }
    if (taskResult.status === 'fulfilled') setTasks(Array.isArray(taskResult.value.tasks) ? taskResult.value.tasks : [])
    else setError(current => current || ('Tasks could not be loaded: ' + taskResult.reason.message))
    if (notificationResult.status === 'fulfilled') setNotifications(Array.isArray(notificationResult.value.notifications) ? notificationResult.value.notifications : [])
    else setError(current => current || ('Notifications could not be loaded: ' + notificationResult.reason.message))
    if (analyticsResult.status === 'fulfilled') setAnalytics(analyticsResult.value)
    else setAnalytics(null)
    if (results.some(result => result.status === 'rejected') && !localStorage.getItem('nexora_token')) navigate('/login')
    setProjectsLoading(false)
  }
  useEffect(() => { load() }, [])
  async function createProject(e) {
    e.preventDefault(); setBusy(true); setError('')
    try { const d=await api('/projects',{method:'POST',body:JSON.stringify({name,description})}); setProjects(current => [d.project,...current]); setTaskProject(current => current || d.project._id); setName(''); setDescription(''); await load() }
    catch(e){setError(e.message)} finally{setBusy(false)}
  }
  async function createTask(e) {
    e.preventDefault(); setBusy(true); setError('')
    try { await api('/tasks',{method:'POST',body:JSON.stringify({title:taskTitle,projectId:taskProject,priority:taskPriority})}); setTaskTitle(''); await load() }
    catch(e){setError(e.message)} finally{setBusy(false)}
  }
  async function updateTask(id,status) {
    try { await api('/tasks/'+id,{method:'PATCH',body:JSON.stringify({status})}); await load() }
    catch(e){setError(e.message)}
  }
  async function removeTask(id) {
    try { await api('/tasks/'+id,{method:'DELETE'}); await load() }
    catch(e){setError(e.message)}
  }
  async function removeProject(id) {
    try { await api('/projects/'+id,{method:'DELETE'}); await load() }
    catch(e){setError(e.message)}
  }
  async function markAllRead() {
    try { await api('/notifications/read-all',{method:'POST',body:JSON.stringify({})}); await load() }
    catch(e){setError(e.message)}
  }
  function exportReport() {
    const rows = [['Type','Name','Status','Priority','Updated']];
    projects.forEach(p => rows.push(['Project',p.name,p.status || '', '', new Date(p.updatedAt).toISOString()]));
    tasks.forEach(t => rows.push(['Task',t.title,t.status,t.priority,new Date(t.updatedAt).toISOString()]));
    const csv = rows.map(row => row.map(value => '"' + String(value ?? '').replace(/"/g,'""') + '"').join(',')).join('\\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = 'nexora-workspace-report.csv'; link.click(); URL.revokeObjectURL(url);
  }
  function logout() { localStorage.removeItem('nexora_token'); localStorage.removeItem('nexora_user'); navigate('/login') }
  const metricCards = [
    ['Projects',analytics?.projects?.total ?? projects.length,FolderKanban],
    ['Tasks',analytics?.tasks?.total ?? tasks.length,ListTodo],
    ['Completed',analytics?.tasks?.done ?? 0,CheckCircle2],
    ['Completion',String(analytics?.tasks?.completionRate ?? 0)+'%',BarChart3]
  ]
  return <main className="section-wrap min-h-[70vh] py-12 sm:py-16">
    <div className="flex flex-wrap items-center justify-between gap-4"><div><p className="text-sm font-semibold text-violet-300">YOUR WORKSPACE</p><h1 className="display-font mt-2 text-3xl font-extrabold">Welcome, {user?.name || 'there'}.</h1><p className="mt-2 text-slate-400">Your projects, tasks and activity in one place.</p></div><button onClick={logout} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300"><LogOut size={16}/> Log out</button></div>
    {error && <p className="mt-6 rounded-lg border border-rose-400/20 bg-rose-400/10 p-3 text-sm text-rose-200">{error}</p>}
    <div id="analytics" className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4">{metricCards.map(([label,value,Icon])=><div key={label} className="glass rounded-2xl p-5"><div className="flex items-center justify-between text-slate-400"><span className="text-sm">{label}</span><Icon size={18} className="text-violet-300"/></div><p className="display-font mt-3 text-3xl font-extrabold">{value}</p></div>)}</div>
    <div id="workspace" className="mt-6 grid gap-6 lg:grid-cols-2">
      <form onSubmit={createProject} className="glass h-fit rounded-2xl p-6"><h2 className="text-lg font-bold">Create a project</h2><label className="mt-4 block text-sm text-slate-300">Project name<input required maxLength={120} value={name} onChange={e=>setName(e.target.value)} className={inputClass} placeholder="Website redesign"/></label><label className="mt-4 block text-sm text-slate-300">Description<textarea maxLength={1000} value={description} onChange={e=>setDescription(e.target.value)} className={inputClass} rows="2" placeholder="What is this project about?"/></label><button disabled={busy} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 font-bold disabled:opacity-60"><Plus size={17}/>Create project</button></form>
      <form onSubmit={createTask} className="glass h-fit rounded-2xl p-6"><h2 className="text-lg font-bold">Add a task</h2><label className="mt-4 block text-sm text-slate-300">Task title<input required maxLength={160} value={taskTitle} onChange={e=>setTaskTitle(e.target.value)} className={inputClass} placeholder="Prepare project brief"/></label><label className="mt-4 block text-sm text-slate-300">Project<select required disabled={projectsLoading || projects.length === 0} value={taskProject} onChange={e=>setTaskProject(e.target.value)} className={inputClass}><option value="">{projectsLoading ? "Loading projects..." : projects.length ? "Select a project" : "Create a project first"}</option>{projects.map(p=><option key={p._id} value={p._id} className="bg-slate-900 text-white">{p.name}</option>)}</select></label><label className="mt-4 block text-sm text-slate-300">Priority<select value={taskPriority} onChange={e=>setTaskPriority(e.target.value)} className={inputClass}><option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option></select></label><button disabled={busy || !projects.length} className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-3 font-bold disabled:opacity-50"><Plus size={17}/>Add task</button>{!projectsLoading && !projects.length && <p className="mt-2 text-xs text-amber-300">No saved projects found. Create a project above, then refresh this list.</p>}</form>
    </div>
    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      <section id="projects" className="glass rounded-2xl p-6"><div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-bold"><FolderKanban size={19} className="text-violet-300"/>Projects</h2><span className="text-xs text-slate-500">{projects.length} total</span></div>{!projects.length?<p className="py-10 text-center text-sm text-slate-500">No projects yet. Create your first project.</p>:<div className="mt-4 space-y-3">{projects.map(p=><article key={p._id} className="flex items-start justify-between gap-3 rounded-xl border border-white/[.08] bg-white/[.025] p-4"><div><h3 className="font-semibold">{p.name}</h3><p className="mt-1 text-sm text-slate-400">{p.description||'No description added.'}</p><p className="mt-2 text-xs capitalize text-violet-300">{p.status}</p></div><button onClick={()=>removeProject(p._id)} aria-label="Delete project" className="rounded-lg p-2 text-slate-500 hover:text-rose-300"><Trash2 size={16}/></button></article>)}</div>}</section>
      <section id="tasks" className="glass rounded-2xl p-6"><div className="flex items-center justify-between"><h2 className="flex items-center gap-2 text-lg font-bold"><ListTodo size={19} className="text-violet-300"/>Tasks</h2><span className="text-xs text-slate-500">{tasks.length} total</span></div>{!tasks.length?<p className="py-10 text-center text-sm text-slate-500">No tasks yet. Add a task to get started.</p>:<div className="mt-4 space-y-3">{tasks.map(t=><article key={t._id} className="rounded-xl border border-white/[.08] bg-white/[.025] p-4"><div className="flex items-start justify-between gap-3"><div><h3 className="font-semibold">{t.title}</h3><p className="mt-1 text-xs text-slate-500">{t.project?.name||'Project'} · <span className="capitalize">{t.priority} priority</span></p></div><button onClick={()=>removeTask(t._id)} aria-label="Delete task" className="text-slate-500 hover:text-rose-300"><Trash2 size={15}/></button></div><div className="mt-3 flex items-center justify-between gap-2"><select value={t.status} onChange={e=>updateTask(t._id,e.target.value)} className="rounded-lg border border-white/10 bg-[#090d18] px-3 py-2 text-xs capitalize"><option value="todo">To do</option><option value="in-progress">In progress</option><option value="done">Done</option></select>{t.status==='done'&&<span className="flex items-center gap-1 text-xs text-emerald-300"><Check size={13}/> Completed</span>}</div></article>)}</div>}</section>
    </div>
    <section id="notifications" className="glass mt-6 rounded-2xl p-6"><div className="flex flex-wrap items-center justify-between gap-3"><h2 className="flex items-center gap-2 text-lg font-bold"><Bell size={19} className="text-violet-300"/>Notifications</h2><button onClick={markAllRead} className="text-xs font-semibold text-violet-300 hover:text-violet-200">Mark all as read</button></div>{!notifications.length?<p className="py-7 text-center text-sm text-slate-500">You're all caught up. New project and task activity will appear here.</p>:<div className="mt-4 space-y-2">{notifications.slice(0,8).map(n=><div key={n._id} className="flex items-start gap-3 rounded-xl bg-white/[.025] p-3"><span className={`mt-1 h-2 w-2 rounded-full ${n.readAt?'bg-slate-600':'bg-violet-400'}`}/><div><p className="text-sm font-semibold">{n.title}</p><p className="mt-1 text-sm text-slate-400">{n.message}</p><p className="mt-1 text-xs text-slate-600">{new Date(n.createdAt).toLocaleString()}</p></div></div>)}</div>}</section>
    <section id="reports" className="glass mt-6 rounded-2xl p-6"><h2 className="text-lg font-bold">Workspace reports</h2><p className="mt-2 text-sm text-slate-400">Download a CSV built from your saved project and task records.</p><button onClick={exportReport} className="mt-4 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-bold text-white hover:bg-violet-400">Export workspace CSV</button></section>\n    <section id="automation" className="glass mt-6 rounded-2xl p-6"><h2 className="text-lg font-bold">Workflow actions</h2><p className="mt-2 text-sm text-slate-400">Create tasks from your project plans and move them through To do, In progress and Done. Status changes are saved to your account and create activity notifications.</p><button onClick={()=>document.getElementById("tasks")?.scrollIntoView({behavior:"smooth"})} className="mt-4 rounded-xl border border-violet-400/30 px-4 py-2.5 text-sm font-bold text-violet-200">Go to task workflow</button></section>\n    <section id="collaboration" className="glass mt-6 rounded-2xl p-6"><h2 className="text-lg font-bold">Workspace collaboration</h2><p className="mt-2 text-sm text-slate-400">This account currently supports personal workspaces. Team invitations and shared multi-user permissions are not enabled yet.</p></section>\n    <section id="security" className="glass mt-6 rounded-2xl p-6"><h2 className="text-lg font-bold">Account security</h2><p className="mt-2 text-sm text-slate-400">Your dashboard APIs require your signed-in session. Sign out here to end the current browser session.</p><button onClick={logout} className="mt-4 rounded-xl border border-white/10 px-4 py-2.5 text-sm font-bold text-slate-200">Sign out securely</button></section>\n    <p className="mt-5 flex items-center gap-2 text-xs text-slate-600"><Clock3 size={13}/> Analytics are calculated from your saved projects and tasks, not sample figures.</p>
  </main>
}
