import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

const ProductCard = ({ product }) => {
  const { addToCart } = useCart()

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:border-cyan-300/50 hover:bg-cyan-50/40 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-cyan-300/30 dark:hover:bg-white/[0.07]">
      <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-900">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-slate-950/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
          {product.category}
        </span>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      </Link>
      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <Link to={`/product/${product.id}`} className="font-bold text-slate-950 transition hover:text-cyan-700 dark:text-white dark:hover:text-cyan-200">
              {product.title}
            </Link>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Rating {product.rating}/5</p>
          </div>
          <p className="font-black text-cyan-700 dark:text-cyan-200">${product.price}</p>
        </div>
        <button
          type="button"
          onClick={() => addToCart(product)}
          className="mt-5 w-full rounded-full border border-slate-200 bg-slate-950 px-4 py-3 text-sm font-bold text-white transition hover:border-cyan-400/50 hover:bg-slate-800 dark:border-white/10 dark:bg-white/[0.06] dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10"
        >
          Add to Cart
        </button>
      </div>
    </article>
  )
}

export default ProductCard
