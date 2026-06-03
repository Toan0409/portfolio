import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiGithub, FiMail, FiDownload, FiArrowDown, FiPhone } from 'react-icons/fi'
import { personalInfo } from '../../data/portfolioData'
import { useTypingEffect } from '../../hooks/useTypingEffect'

function Avatar() {
  const [imgError, setImgError] = useState(false)
  return (
    <div className="relative w-56 h-56 sm:w-72 sm:h-72 mx-auto">
      {/* Outer rotating ring */}
      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-indigo-600 animate-spin-slow p-[3px]">
        <div className="w-full h-full rounded-full bg-white dark:bg-slate-950" />
      </div>
      {/* Inner reverse ring */}
      <div className="absolute inset-2 rounded-full bg-gradient-to-tl from-blue-600 via-transparent to-cyan-400 animate-spin-slow-reverse opacity-50" />
      {/* Image or initials */}
      <div className="absolute inset-[5px] rounded-full overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
        {!imgError ? (
          <img
            src="/avatar.jpg"
            alt="Tran Quoc Toan"
            className="w-full h-full object-cover"
            onError={() => setImgError(true)}
          />
        ) : (
          <span className="text-white font-bold text-5xl sm:text-6xl select-none">TQT</span>
        )}
      </div>
      {/* Glow */}
      <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-2xl scale-110 -z-10" />
    </div>
  )
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' },
})

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.roles)

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30 dark:from-slate-950 dark:via-blue-950/30 dark:to-slate-950" />
      <div className="absolute inset-0 bg-grid-pattern opacity-60 dark:opacity-40" />
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-blue-400/20 dark:bg-blue-600/15 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-indigo-400/20 dark:bg-indigo-600/15 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-cyan-400/5 rounded-full blur-3xl" />

      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-[calc(100vh-4rem)]">
          {/* Text side */}
          <div className="order-2 lg:order-1 text-center lg:text-left">
            <motion.div {...fadeUp(0.1)}>
              <span className="inline-block px-4 py-1.5 mb-5 text-xs font-semibold tracking-widest uppercase rounded-full
                               text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30
                               border border-blue-200 dark:border-blue-800">
                👋 Hello, I am
              </span>
            </motion.div>

            <motion.h1 {...fadeUp(0.2)} className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight mb-4">
              <span className="text-slate-900 dark:text-white">Tran Quoc</span>
              <br />
              <span className="text-gradient">Toan</span>
            </motion.h1>

            {/* Typing effect */}
            <motion.div {...fadeUp(0.35)} className="h-9 mb-5 flex items-center gap-2 justify-center lg:justify-start">
              <span className="text-xl sm:text-2xl font-semibold text-slate-600 dark:text-slate-300">
                {typedText}
              </span>
              <span className="inline-block w-0.5 h-6 bg-blue-500 animate-pulse rounded-full" />
            </motion.div>

            <motion.p {...fadeUp(0.45)} className="text-slate-600 dark:text-slate-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
              {personalInfo.shortBio}
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.55)} className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8">
              <a href={personalInfo.cvPath} download className="btn-primary">
                <FiDownload size={16} />
                Download CV
              </a>
              <a href="#contact" onClick={e => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
                className="btn-outline">
                <FiMail size={16} />
                Contact Me
              </a>
            </motion.div>

            {/* Social links */}
            <motion.div {...fadeUp(0.65)} className="flex items-center gap-4 justify-center lg:justify-start">
              {[
                { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
                { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
                { icon: FiPhone, href: `tel:${personalInfo.phone}`, label: 'Phone' },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-xl glass-card flex items-center justify-center
                             text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400
                             hover:scale-110 transition-all duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Avatar side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="order-1 lg:order-2 flex items-center justify-center animate-float"
          >
            <Avatar />
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600 hover:text-blue-500 transition-colors group"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiArrowDown size={16} />
        </motion.div>
      </motion.button>
    </section>
  )
}
