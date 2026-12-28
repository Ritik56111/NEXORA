import { useState } from 'react'
import { Mail, MessageCircle, MapPin, Send, CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { api } from '../lib/api'
export default function Contact() {
  const [sent, setSent] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const update = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  const submit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      await api('/contact', {
        method: 'POST',
        body: JSON.stringify(form)
      })
      setSent(true)
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      setError(err.message || 'Unable to send your message.')
    } finally {
      setLoading(false)
    }
  }
  return (
    <main className="page-glow min-h-screen">
      <section className="section-wrap py-20">
        <SectionHeading
          eyebrow="We're here to help"
          title="Let's start a conversation."
          description="Have a question, an idea or just want to say hello? Send our team a message."
        />
        <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-[.8fr_1.2fr]">
          <div className="space-y-4">
            <div className="glass rounded-2xl p-6">
              <Mail className="mb-4 text-violet-300" />
              <h3 className="font-bold">Email us</h3>
              <p className="mt-2 text-sm text-slate-400">
                <a href="mailto:kaushalritik2731@gmail.com" className="hover:text-violet-300">kaushalritik2731@gmail.com</a>
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <MessageCircle className="mb-4 text-violet-300" />
              <h3 className="font-bold">Talk to sales</h3>
              <p className="mt-2 text-sm text-slate-400">
                <a href="tel:+919170881435" className="hover:text-violet-300">+91 9170881435</a>
              </p>
            </div>
            <div className="glass rounded-2xl p-6">
              <MapPin className="mb-4 text-violet-300" />
              <h3 className="font-bold">Our location</h3>
              <p className="mt-2 text-sm text-slate-400">
                Meerut, Uttar Pradesh, India.
              </p>
            </div>
          </div>
          <form onSubmit={submit} className="glass rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold">Send a message</h2>
            {sent ? (
              <div className="mt-8 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-emerald-200">
                <CheckCircle2 className="mb-2" />
                Thank you! Your message has been saved successfully.
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {[
                  ['name', 'Your name', 'text'],
                  ['email', 'Email address', 'email'],
                  ['subject', 'Subject', 'text']
                ].map(([name, label, type]) => (
                  <label key={name} className="block text-sm text-slate-300">
                    {label}
                    <input
                      required
                      name={name}
                      type={type}
                      value={form[name]}
                      onChange={update}
                      maxLength={name === 'subject' ? 150 : 254}
                      className="mt-2 w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-400"
                      placeholder={label}
                    />
                  </label>
                ))}
                <label className="block text-sm text-slate-300">
                  Message
                  <textarea
                    required
                    name="message"
                    rows="5"
                    maxLength={5000}
                    value={form.message}
                    onChange={update}
                    className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 text-sm outline-none transition placeholder:text-slate-600 focus:border-violet-400"
                    placeholder="Tell us how we can help..."
                  />
                </label>
                {error && (
                  <p className="text-sm text-red-400">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-3 font-bold hover:bg-violet-400 disabled:opacity-50"
                >
                  <Send size={16} />
                  {loading ? 'Sending...' : 'Send message'}
                </button>
              </div>
            )}
            <p className="mt-4 text-xs text-slate-500">
              Your enquiry will be submitted securely to our server.
            </p>
          </form>
        </div>
      </section>
    </main>
  )
}

