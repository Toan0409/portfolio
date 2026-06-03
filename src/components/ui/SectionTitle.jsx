import { motion } from 'framer-motion'

export default function SectionTitle({ tag, title, highlight, subtitle }) {
  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      {tag && (
        <span className="inline-block px-4 py-1.5 mb-4 text-xs font-semibold tracking-widest uppercase
                         text-blue-600 dark:text-blue-400
                         bg-blue-50 dark:bg-blue-900/30
                         rounded-full border border-blue-200 dark:border-blue-800">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
        {title}{' '}
        {highlight && (
          <span className="text-gradient">{highlight}</span>
        )}
      </h2>
      {subtitle && (
        <p className="text-slate-500 dark:text-slate-400 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="mt-5 flex items-center justify-center gap-2">
        <div className="h-px w-16 bg-gradient-to-r from-transparent to-blue-500 rounded-full" />
        <div className="h-1.5 w-6 bg-blue-500 rounded-full" />
        <div className="h-px w-16 bg-gradient-to-l from-transparent to-blue-500 rounded-full" />
      </div>
    </motion.div>
  )
}
