import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import useCart from '../hooks/useCart'

const ProductDetails = () => {
  const { id } = useParams()
  const { addToCart } = useCart()
  const product = products.find((item) => item.id === id)

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-2xl shadow-slate-200/70 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/20 sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">Product not found</p>
          <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-5xl">This product is not available.</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300">
            The item may have been removed or the product link may be incorrect.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
          >
            Back to Products
          </Link>
        </div>
      </section>
    )
  }

  return (
    <section className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
      <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-200/70 dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/30">
        <img src={product.image} alt={product.title} className="h-full min-h-[360px] w-full object-cover sm:min-h-[420px]" />
      </div>

      <div className="flex flex-col justify-center">
        <Link to="/products" className="mb-6 text-sm font-semibold text-cyan-700 hover:text-cyan-600 dark:text-cyan-200 dark:hover:text-cyan-100">
          Back to products
        </Link>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">{product.category}</p>
        <h1 className="mt-3 text-4xl font-black text-slate-950 dark:text-white sm:text-5xl">{product.title}</h1>
        <div className="mt-7 flex flex-wrap items-center gap-4">
          <p className="text-3xl font-black text-cyan-700 dark:text-cyan-200">${product.price}</p>
          <p className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200">
            Rating {product.rating}/5
          </p>
        </div>
        <p className="mt-6 text-lg leading-8 text-slate-600 dark:text-slate-300">{product.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
          >
            Add to Cart
          </button>
          <Link
            to="/cart"
            className="rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-bold text-slate-950 shadow-sm hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]"
          >
            View Cart
          </Link>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails
