import { motion } from 'framer-motion'
import { FiCalendar, FiMapPin, FiMail, FiGithub, FiBook, FiAward } from 'react-icons/fi'
import { personalInfo, stats, strengths } from '../../data/portfolioData'
import SectionTitle from '../ui/SectionTitle'

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

function InfoRow({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
      <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400 shrink-0">
        <Icon size={14} />
      </div>
      {children}
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="section-padding bg-slate-50/50 dark:bg-slate-900/40">
      <div className="section-container">
        <SectionTitle tag="About Me" title="Who" highlight="I Am" subtitle="A passionate developer from Ha Noi, building clean and scalable web applications." />

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left — bio + info */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <motion.p variants={item} className="text-slate-700 dark:text-slate-300 leading-relaxed mb-6 text-base">
              {personalInfo.bio}
            </motion.p>
            <motion.p variants={item} className="text-slate-600 dark:text-slate-400 leading-relaxed mb-8 text-sm">
              My short-term goal is to join a real-world engineering team and contribute immediately. Long-term, I want to architect solutions that truly make a difference — scalable platforms, smart integrations, and products people enjoy using.
            </motion.p>

            {/* Personal details */}
            <motion.div variants={item} className="grid sm:grid-cols-2 gap-3 mb-8">
              <InfoRow icon={FiCalendar}>
                <span><span className="font-medium text-slate-800 dark:text-slate-200">Born</span> — {personalInfo.dob}</span>
              </InfoRow>
              <InfoRow icon={FiMapPin}>
                <span><span className="font-medium text-slate-800 dark:text-slate-200">Location</span> — {personalInfo.location}</span>
              </InfoRow>
              <InfoRow icon={FiMail}>
                <a href={`mailto:${personalInfo.email}`} className="hover:text-blue-500 transition-colors truncate">
                  {personalInfo.email}
                </a>
              </InfoRow>
              <InfoRow icon={FiGithub}>
                <a href={personalInfo.github} target="_blank" rel="noreferrer" className="hover:text-blue-500 transition-colors">
                  github.com/Toan0409
                </a>
              </InfoRow>
              <InfoRow icon={FiBook}>
                <span><span className="font-medium text-slate-800 dark:text-slate-200">{personalInfo.university}</span></span>
              </InfoRow>
              <InfoRow icon={FiAward}>
                <span><span className="font-medium text-slate-800 dark:text-slate-200">GPA</span> — {personalInfo.gpa}</span>
              </InfoRow>
            </motion.div>

            {/* Stats */}
            <motion.div variants={item} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map(({ label, value }) => (
                <div key={label} className="glass-card rounded-2xl p-4 text-center">
                  <div className="text-2xl font-black text-gradient mb-1">{value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">{label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right — strengths */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {strengths.map(({ icon, title, description }) => (
              <motion.div
                key={title}
                variants={item}
                whileHover={{ y: -4, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 group cursor-default"
              >
                <div className="text-3xl mb-3">{icon}</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-sm">{title}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">{description}</p>
              </motion.div>
            ))}

            {/* Education card */}
            <motion.div
              variants={item}
              className="sm:col-span-2 glass-card rounded-2xl p-6 bg-gradient-to-br from-blue-600/10 to-cyan-500/5 dark:from-blue-600/20 dark:to-cyan-500/10 border-blue-200/60 dark:border-blue-700/50"
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">🎓</div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-1">Ha Noi University of Industry</h3>
                  <p className="text-blue-600 dark:text-blue-400 text-sm font-medium mb-1">B.Sc. Computer Science · 2022 – 2026</p>
                  <p className="text-slate-500 dark:text-slate-400 text-xs">GPA 3.4/4 · Focused on software engineering, algorithms, and full-stack web development.</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
