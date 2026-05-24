import { useMemo, useState } from 'react'
import ProductCard from '../components/ProductCard'
import { products } from '../data/products'

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const categories = useMemo(() => ['All', ...new Set(products.map((product) => product.category))], [])

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return products.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory
      const searchableText = `${product.title} ${product.category} ${product.description}`.toLowerCase()
      const matchesSearch = searchableText.includes(normalizedSearch)

      return matchesCategory && matchesSearch
    })
  }, [activeCategory, searchTerm])

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">Products</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-5xl">Explore the full ShopSphere catalog.</h1>
        <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
          Browse dummy product listings for audio, wearables, workspace gear, and gaming accessories.
        </p>
      </div>

      <div className="mb-8 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.04] sm:p-5">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto] lg:items-center">
          <label className="relative block">
            <span className="sr-only">Search products</span>
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by product, category, or description"
              className="h-12 w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-11 pr-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white dark:border-white/10 dark:bg-slate-950/50 dark:text-white dark:focus:border-cyan-300/50 dark:focus:bg-slate-950/80"
            />
          </label>

          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'} found
          </p>
        </div>

        <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
          {categories.map((category) => {
            const isActive = category === activeCategory

            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`min-w-max rounded-full border px-4 py-2 text-sm font-bold transition ${
                  isActive
                    ? 'border-cyan-300 bg-cyan-300 text-slate-950'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-cyan-400/50 hover:bg-cyan-50 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {filteredProducts.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm dark:border-white/15 dark:bg-white/[0.04] sm:p-12">
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">No products found.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-300">
            Try a different search term or choose another category to keep exploring.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory('All')
              setSearchTerm('')
            }}
            className="mt-8 rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
          >
            Clear Filters
          </button>
        </div>
      )}
    </section>
  )
}

export default Products
