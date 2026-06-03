import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { skills } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

const TABS = [
  { id: 'backend', label: '⚙️ Backend', color: 'from-blue-600 to-indigo-600' },
  { id: 'frontend', label: '🎨 Frontend', color: 'from-cyan-500 to-blue-500' },
  { id: 'database', label: '🗄️ Database', color: 'from-purple-600 to-violet-600' },
  { id: 'devops', label: '🔧 Dev Tools', color: 'from-orange-500 to-amber-500' },
]

function SkillBar({ name, level, color, inView }) {
  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{name}</span>
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">{level}%</span>
      </div>
      <div className="h-2 bg-slate-200 dark:bg-slate-700/60 rounded-full overflow-hidden">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${color}`}
          initial={{ width: 0 }}
          animate={{ width: inView ? `${level}%` : 0 }}
          transition={{ duration: 1, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const [active, setActive] = useState('backend')
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true })
  const tab = TABS.find(t => t.id === active)
  const list = skills[active] || []

  return (
    <section id="skills" className="section-padding">
      <div className="section-container">
        <SectionTitle
          tag="Technical Skills"
          title="My"
          highlight="Expertise"
          subtitle="Technologies I work with daily and tools I've mastered through real-world projects."
        />

        {/* Tab buttons */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 focus:outline-none
                ${active === t.id
                  ? 'text-white shadow-lg shadow-blue-500/30'
                  : 'text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/60 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
            >
              {active === t.id && (
                <motion.div
                  layoutId="tab-bg"
                  className={`absolute inset-0 rounded-xl bg-gradient-to-r ${t.color}`}
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>

        {/* Skill bars */}
        <div ref={ref} className="max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <h3 className={`text-base font-bold mb-6 bg-gradient-to-r ${tab.color} bg-clip-text text-transparent`}>
                {tab.label} Skills
              </h3>
              {list.map(({ name, level }) => (
                <SkillBar key={name} name={name} level={level} color={tab.color} inView={inView} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Tech badges cloud */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-14 text-center"
        >
          <p className="text-xs text-slate-400 dark:text-slate-600 uppercase tracking-widest font-semibold mb-5">
            All Technologies
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {[
              'Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'JWT',
              'Python', 'React', 'JavaScript', 'HTML', 'CSS', 'Bootstrap', 'JSP',
              'MySQL', 'Redis', 'REST API', 'Maven', 'Git', 'GitHub', 'VNPAY', 'TMDb API', 'Google Gemini AI',
            ].map(tech => (
              <motion.span
                key={tech}
                whileHover={{ scale: 1.08, y: -2 }}
                className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-default
                           bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300
                           border border-slate-200 dark:border-slate-700
                           hover:border-blue-300 dark:hover:border-blue-600
                           hover:text-blue-600 dark:hover:text-blue-400
                           hover:bg-blue-50 dark:hover:bg-blue-900/20
                           transition-all duration-200"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
