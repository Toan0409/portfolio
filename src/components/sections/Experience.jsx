import { motion } from 'framer-motion'
import { FiBook, FiCode, FiPlay } from 'react-icons/fi'
import { experiences } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

const TYPE_CONFIG = {
  education: { icon: FiBook, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/30', dot: 'bg-purple-500', border: 'border-purple-200 dark:border-purple-800' },
  project:   { icon: FiCode,  color: 'text-blue-600 dark:text-blue-400',   bg: 'bg-blue-50 dark:bg-blue-900/30',     dot: 'bg-blue-500',   border: 'border-blue-200 dark:border-blue-800' },
  course:    { icon: FiPlay,  color: 'text-cyan-600 dark:text-cyan-400',   bg: 'bg-cyan-50 dark:bg-cyan-900/30',     dot: 'bg-cyan-500',   border: 'border-cyan-200 dark:border-cyan-800' },
}

function TimelineItem({ exp, index }) {
  const cfg = TYPE_CONFIG[exp.type]
  const Icon = cfg.icon

  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className={`relative flex gap-4 sm:gap-6
        ${index % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse sm:text-right'}`}
    >
      {/* Dot */}
      <div className="flex flex-col items-center shrink-0 sm:hidden">
        <div className={`w-3 h-3 rounded-full ${cfg.dot} ring-4 ring-white dark:ring-slate-950 z-10 mt-1.5`} />
        {index < experiences.length - 1 && (
          <div className="w-px flex-1 bg-slate-200 dark:bg-slate-700 mt-1" />
        )}
      </div>

      {/* Card */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        className={`glass-card rounded-2xl p-5 flex-1 border ${cfg.border} mb-6`}
      >
        <div className={`flex items-center gap-2 mb-2 ${index % 2 !== 0 ? 'sm:justify-end' : ''}`}>
          <div className={`w-7 h-7 rounded-lg ${cfg.bg} flex items-center justify-center`}>
            <Icon size={13} className={cfg.color} />
          </div>
          <span className={`text-xs font-semibold uppercase tracking-wide ${cfg.color}`}>
            {exp.type === 'education' ? 'Education' : exp.type === 'project' ? 'Project' : 'Course'}
          </span>
          {exp.current && (
            <span className="px-2 py-0.5 text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
              Current
            </span>
          )}
        </div>

        <h3 className="font-bold text-slate-900 dark:text-white text-base mb-0.5">{exp.title}</h3>
        <p className={`text-sm font-medium text-blue-600 dark:text-blue-400 mb-1`}>{exp.organization}</p>
        <p className="text-xs text-slate-400 dark:text-slate-500 mb-2">{exp.period}</p>
        <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{exp.description}</p>

        <div className={`flex flex-wrap gap-1.5 ${index % 2 !== 0 ? 'sm:justify-end' : ''}`}>
          {exp.tags.map(tag => (
            <span key={tag} className={`px-2.5 py-0.5 text-[11px] font-medium rounded-md ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
              {tag}
            </span>
          ))}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-container">
        <SectionTitle
          tag="My Journey"
          title="Experience &"
          highlight="Education"
          subtitle="My learning path and the projects that shaped my skills as a developer."
        />

        {/* Desktop: two-column timeline. Mobile: single column */}
        <div className="max-w-3xl mx-auto">
          {/* Mobile layout */}
          <div className="sm:hidden relative pl-8 border-l-2 border-slate-200 dark:border-slate-700/60">
            {experiences.map((exp, i) => (
              <TimelineItem key={exp.id} exp={exp} index={i} />
            ))}
          </div>

          {/* Desktop layout — proper alternating timeline */}
          <div className="hidden sm:block relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/60 via-cyan-400/40 to-transparent -translate-x-1/2" />

            <div className="space-y-0">
              {experiences.map((exp, i) => {
                const cfg = TYPE_CONFIG[exp.type]
                const isLeft = i % 2 === 0
                return (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55, delay: i * 0.08 }}
                    className={`relative flex items-start gap-0 mb-8 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
                  >
                    {/* Card (50% width) */}
                    <div className={`w-[calc(50%-28px)] ${isLeft ? 'pr-8 text-right' : 'pl-8'}`}>
                      <motion.div whileHover={{ scale: 1.02 }} className={`glass-card rounded-2xl p-5 border ${cfg.border}`}>
                        <div className={`flex items-center gap-2 mb-2 ${isLeft ? 'justify-end' : ''}`}>
                          {exp.current && (
                            <span className="px-2 py-0.5 text-[10px] font-bold bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full">
                              Now
                            </span>
                          )}
                          <div className={`w-7 h-7 rounded-lg ${cfg.bg} flex items-center justify-center`}>
                            <cfg.icon size={13} className={cfg.color} />
                          </div>
                          <span className={`text-xs font-semibold uppercase tracking-wide ${cfg.color}`}>
                            {exp.type === 'education' ? 'Education' : exp.type === 'project' ? 'Project' : 'Course'}
                          </span>
                        </div>
                        <h3 className="font-bold text-slate-900 dark:text-white text-sm mb-0.5">{exp.title}</h3>
                        <p className="text-xs font-medium text-blue-600 dark:text-blue-400 mb-0.5">{exp.organization}</p>
                        <p className="text-xs text-slate-400 mb-2">{exp.period}</p>
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">{exp.description}</p>
                        <div className={`flex flex-wrap gap-1 ${isLeft ? 'justify-end' : ''}`}>
                          {exp.tags.map(tag => (
                            <span key={tag} className={`px-2 py-0.5 text-[10px] font-medium rounded-md ${cfg.bg} ${cfg.color} border ${cfg.border}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    </div>

                    {/* Center dot */}
                    <div className="absolute left-1/2 -translate-x-1/2 top-6 z-10">
                      <div className={`w-4 h-4 rounded-full ${cfg.dot} ring-4 ring-white dark:ring-slate-950 shadow-md`} />
                    </div>

                    {/* Spacer for opposite side */}
                    <div className="w-[calc(50%-28px)]" />
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
