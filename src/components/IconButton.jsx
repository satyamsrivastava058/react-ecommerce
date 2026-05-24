const IconButton = ({ children, label, className = '', onClick }) => {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-400/50 hover:bg-cyan-50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10 dark:hover:text-white ${className}`}
    >
      {children}
    </button>
  )
}

export default IconButton
