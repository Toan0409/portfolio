import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiPhone, FiMapPin, FiHeart } from 'react-icons/fi'
import { personalInfo } from '../../data/portfolioData'

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const scrollTo = (href) => {
    const el = document.getElementById(href.replace('#', ''))
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800/60">
      <div className="section-container py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white font-bold text-xs">
                T
              </div>
              <span className="font-bold text-white text-sm">Tran Quoc Toan</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-500">{personalInfo.shortBio}</p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Navigation</h4>
            <ul className="space-y-2">
              {NAV_LINKS.map(({ label, href }) => (
                <li key={href}>
                  <button
                    onClick={() => scrollTo(href)}
                    className="text-xs text-slate-500 hover:text-blue-400 transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Contact</h4>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${personalInfo.email}`} className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-400 transition-colors">
                  <FiMail size={13} />
                  {personalInfo.email}
                </a>
              </li>
              <li>
                <a href={`tel:${personalInfo.phone}`} className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-400 transition-colors">
                  <FiPhone size={13} />
                  {personalInfo.phone}
                </a>
              </li>
              <li>
                <span className="flex items-center gap-2 text-xs text-slate-500">
                  <FiMapPin size={13} />
                  {personalInfo.location}
                </span>
              </li>
              <li>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs text-slate-500 hover:text-blue-400 transition-colors">
                  <FiGithub size={13} />
                  github.com/Toan0409
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider & copyright */}
        <div className="border-t border-slate-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} Tran Quoc Toan. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 flex items-center gap-1">
            Built with <FiHeart size={11} className="text-red-400" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
