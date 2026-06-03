import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiExternalLink, FiChevronDown, FiChevronUp } from 'react-icons/fi'
import { projects } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'
import TechBadge from '../ui/TechBadge'

function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -6 }}
      className={`glass-card rounded-3xl overflow-hidden flex flex-col
        ${project.highlight ? 'ring-2 ring-blue-500/40 shadow-blue-500/10 shadow-2xl' : ''}`}
    >
      {/* Banner */}
      <div className={`relative h-40 bg-gradient-to-br ${project.gradient} p-6 flex items-end justify-between overflow-hidden`}>
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-20"
          style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '20px 20px' }}
        />
        <div className="absolute -top-6 -right-6 w-28 h-28 bg-white/10 rounded-full blur-2xl" />
        <div className="absolute -bottom-8 -left-4 w-24 h-24 bg-black/10 rounded-full blur-xl" />

        <div className="relative">
          {project.highlight && (
            <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase rounded-full bg-white/20 text-white mb-2">
              Featured
            </span>
          )}
          <h3 className="text-white font-bold text-lg leading-tight">{project.title}</h3>
          <p className="text-white/70 text-xs mt-0.5">{project.period} · {project.role}</p>
        </div>

        <span className="relative text-4xl">{project.icon}</span>
      </div>

      {/* Body */}
      <div className="p-6 flex flex-col flex-1">
        <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-4">
          {project.description}
        </p>

        {/* Features accordion */}
        <AnimatePresence>
          {expanded && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden mb-4 space-y-1.5"
            >
              {project.features.map(f => (
                <li key={f} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0 text-[9px]">✓</span>
                  {f}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>

        <button
          onClick={() => setExpanded(e => !e)}
          className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium mb-4 self-start transition-colors"
        >
          {expanded ? <><FiChevronUp size={13} /> Hide details</> : <><FiChevronDown size={13} /> Show details</>}
        </button>

        {/* Tech badges */}
        <div className="flex flex-wrap gap-1.5 mb-5 flex-1">
          {project.tech.map(t => <TechBadge key={t} name={t} />)}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3 pt-4 border-t border-slate-200/60 dark:border-slate-700/40">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400
                       hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
          >
            <FiGithub size={14} />
            {project.githubFrontend ? 'Backend' : 'Source Code'}
          </a>
          {project.githubFrontend && (
            <a
              href={project.githubFrontend}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400
                         hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              <FiGithub size={14} />
              Frontend
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="ml-auto flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400
                         hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
            >
              <FiExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-slate-50/50 dark:bg-slate-900/40">
      <div className="section-container">
        <SectionTitle
          tag="Portfolio"
          title="My"
          highlight="Projects"
          subtitle="Real-world applications built from scratch — from system design to deployment-ready code."
        />

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href="https://github.com/Toan0409"
            target="_blank"
            rel="noreferrer"
            className="btn-outline inline-flex"
          >
            <FiGithub size={16} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}
