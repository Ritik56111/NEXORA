import { Routes, Route, useLocation, Navigate, Link } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Features from './pages/Features'
import Pricing from './pages/Pricing'
import About from './pages/About'
import Contact from './pages/Contact'
import Dashboard from './pages/Dashboard'
import { Login, Signup } from './pages/Auth'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ProtectedRoute({ children }) {
  return localStorage.getItem('nexora_token')
    ? children
    : <Navigate to="/login" replace />
}

function NotFound() {
  return (
    <main className="section-wrap flex min-h-[65vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-sm font-bold tracking-[.25em] text-violet-300">404 · PAGE NOT FOUND</p>
      <h1 className="display-font mt-4 text-5xl font-extrabold">This page took a wrong turn.</h1>
      <p className="mt-4 max-w-md text-slate-400">The page may have moved or the link may be incorrect.</p>
      <Link to="/" className="mt-8 rounded-xl bg-violet-500 px-6 py-3 font-semibold text-white hover:bg-violet-400">Back to home</Link>
    </main>
  )
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  )
}
