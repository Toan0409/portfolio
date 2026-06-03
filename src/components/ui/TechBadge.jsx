export default function TechBadge({ name, size = 'sm' }) {
  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-sm',
  }
  return (
    <span
      className={`${sizes[size]} font-medium rounded-lg
        bg-blue-50 dark:bg-blue-900/30
        text-blue-700 dark:text-blue-300
        border border-blue-200/60 dark:border-blue-700/50
        transition-colors`}
    >
      {name}
    </span>
  )
}
