const categories = [
  { name: 'Audio', count: '42 products', accent: 'bg-cyan-300' },
  { name: 'Wearables', count: '31 products', accent: 'bg-emerald-300' },
  { name: 'Workspace', count: '58 products', accent: 'bg-pink-300' },
  { name: 'Gaming', count: '26 products', accent: 'bg-amber-300' },
]

const CategorySection = () => {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">Categories</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white sm:text-3xl">Shop by lifestyle</h2>
        </div>
        <a href="#" className="text-sm font-semibold text-cyan-700 hover:text-cyan-600 dark:text-cyan-200 dark:hover:text-cyan-100">
          View all categories
        </a>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((category) => (
          <a
            href="#"
            key={category.name}
            className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-50/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-white/20 dark:hover:bg-white/[0.07]"
          >
            <span className={`mb-10 block h-12 w-12 rounded-2xl ${category.accent} opacity-90 shadow-lg transition group-hover:scale-105`} />
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">{category.name}</h3>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{category.count}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export default CategorySection
