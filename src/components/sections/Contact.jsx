import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiGithub, FiLinkedin, FiSend, FiCheck } from 'react-icons/fi'
import { personalInfo } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

const CONTACT_ITEMS = [
  {
    icon: FiMail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: FiPhone,
    label: 'Phone',
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    gradient: 'from-purple-500 to-violet-500',
  },
  {
    icon: FiMapPin,
    label: 'Location',
    value: personalInfo.location,
    href: null,
    gradient: 'from-emerald-500 to-teal-500',
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'github.com/Toan0409',
    href: personalInfo.github,
    gradient: 'from-slate-600 to-slate-700',
  },
]

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Invalid email address'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
    if (errors[name]) setErrors(er => ({ ...er, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setStatus('loading')
    // Simulated send — integrate with EmailJS or FormSpree in production
    await new Promise(r => setTimeout(r, 1500))
    setStatus('success')
    setForm(INITIAL_FORM)
    setTimeout(() => setStatus('idle'), 4000)
  }

  const inputClass = (field) =>
    `w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200
     bg-slate-100 dark:bg-slate-800/60 text-slate-900 dark:text-white
     placeholder:text-slate-400 dark:placeholder:text-slate-500
     border ${errors[field]
      ? 'border-red-400 dark:border-red-500 focus:ring-2 focus:ring-red-400/30'
      : 'border-slate-200 dark:border-slate-700 focus:border-blue-400 dark:focus:border-blue-500 focus:ring-2 focus:ring-blue-400/20'
     }`

  return (
    <section id="contact" className="section-padding bg-slate-50/50 dark:bg-slate-900/40">
      <div className="section-container">
        <SectionTitle
          tag="Get In Touch"
          title="Contact"
          highlight="Me"
          subtitle="Have a project in mind or want to collaborate? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-10">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Let's work together</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-6">
                I'm currently open to internship and full-time opportunities. Whether you have a question or just want to say hi, my inbox is always open.
              </p>
            </motion.div>

            <div className="space-y-3">
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href, gradient }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  whileHover={{ x: 4 }}
                >
                  {href ? (
                    <a
                      href={href}
                      target={href.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      className="flex items-center gap-4 p-4 glass-card rounded-2xl group"
                    >
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shrink-0`}>
                        <Icon size={16} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400 font-medium mb-0.5">{label}</p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 font-medium group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors truncate">{value}</p>
                      </div>
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 p-4 glass-card rounded-2xl">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shrink-0`}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <p className="text-xs text-slate-400 font-medium mb-0.5">{label}</p>
                        <p className="text-sm text-slate-700 dark:text-slate-300 font-medium">{value}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Your Name *</label>
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Nguyen Van A" className={inputClass('name')} />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Email Address *</label>
                  <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="you@example.com" className={inputClass('email')} />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Subject</label>
                <input name="subject" value={form.subject} onChange={handleChange} placeholder="Job opportunity / Collaboration" className={inputClass('subject')} />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5">Message *</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange}
                  rows={5} placeholder="Tell me about your project or opportunity..."
                  className={`${inputClass('message')} resize-none`}
                />
                {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status === 'loading' || status === 'success'}
                className="w-full btn-primary justify-center py-3.5 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                <AnimatePresence mode="wait">
                  {status === 'loading' && (
                    <motion.span key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending...
                    </motion.span>
                  )}
                  {status === 'success' && (
                    <motion.span key="success" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <FiCheck size={16} /> Message Sent!
                    </motion.span>
                  )}
                  {(status === 'idle' || status === 'error') && (
                    <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                      <FiSend size={16} /> Send Message
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              <p className="text-center text-xs text-slate-400 dark:text-slate-600">
                I'll reply within 24 hours. You can also reach me directly at{' '}
                <a href={`mailto:${personalInfo.email}`} className="text-blue-500 hover:underline">{personalInfo.email}</a>
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
