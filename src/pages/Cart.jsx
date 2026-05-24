import { Link } from 'react-router-dom'
import useCart from '../hooks/useCart'

const Cart = () => {
  const { cartItems, cartTotal, decreaseQuantity, increaseQuantity, removeFromCart, totalItems } = useCart()

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-8 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-700 dark:text-cyan-200">Cart</p>
        <h1 className="mt-3 text-3xl font-black text-slate-950 dark:text-white sm:text-5xl">Review your ShopSphere cart.</h1>
        <p className="mt-4 text-base leading-8 text-slate-600 dark:text-slate-300">
          Adjust quantities, remove products, and review your frontend-only order total.
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="rounded-[2rem] border border-dashed border-slate-300 bg-white p-8 text-center shadow-sm dark:border-white/15 dark:bg-white/[0.04] sm:p-12">
          <h2 className="text-2xl font-black text-slate-950 dark:text-white">Your cart is empty.</h2>
          <p className="mx-auto mt-3 max-w-xl text-slate-600 dark:text-slate-300">
            Add products from the catalog to see them appear here with quantity controls and live totals.
          </p>
          <Link
            to="/products"
            className="mt-8 inline-flex rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <article
                key={item.id}
                className="grid gap-4 rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-white/[0.04] sm:grid-cols-[120px_1fr] sm:p-5"
              >
                <img src={item.image} alt={item.title} className="h-32 w-full rounded-3xl object-cover sm:h-full" />
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-200">{item.category}</p>
                    <Link to={`/product/${item.id}`} className="mt-2 block text-xl font-black text-slate-950 hover:text-cyan-700 dark:text-white dark:hover:text-cyan-200">
                      {item.title}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Rating {item.rating}/5</p>
                    <p className="mt-3 text-lg font-black text-cyan-700 dark:text-cyan-200">${item.price}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <div className="flex h-11 items-center rounded-full border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-slate-950/40">
                      <button
                        type="button"
                        onClick={() => decreaseQuantity(item.id)}
                        className="grid h-11 w-11 place-items-center text-lg font-bold text-slate-600 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                        aria-label={`Decrease ${item.title} quantity`}
                      >
                        -
                      </button>
                      <span className="min-w-8 text-center text-sm font-bold text-slate-950 dark:text-white">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => increaseQuantity(item.id)}
                        className="grid h-11 w-11 place-items-center text-lg font-bold text-slate-600 hover:text-slate-950 dark:text-slate-200 dark:hover:text-white"
                        aria-label={`Increase ${item.title} quantity`}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.id)}
                      className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-700 shadow-sm transition hover:border-red-300/60 hover:bg-red-50 hover:text-red-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-slate-200 dark:hover:border-red-300/40 dark:hover:bg-red-400/10 dark:hover:text-red-100"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="h-fit rounded-[2rem] border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-200/70 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/20">
            <h2 className="text-xl font-black text-slate-950 dark:text-white">Order Summary</h2>
            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Total items</span>
                <span className="font-bold text-slate-950 dark:text-white">{totalItems}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Subtotal</span>
                <span className="font-bold text-slate-950 dark:text-white">${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600 dark:text-slate-300">
                <span>Shipping</span>
                <span className="font-bold text-cyan-700 dark:text-cyan-200">Free</span>
              </div>
            </div>
            <div className="mt-6 border-t border-slate-200 pt-6 dark:border-white/10">
              <div className="flex justify-between text-lg font-black text-slate-950 dark:text-white">
                <span>Total</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <button
                type="button"
                className="mt-6 w-full rounded-full bg-cyan-300 px-6 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
              >
                Checkout
              </button>
            </div>
          </aside>
        </div>
      )}
    </section>
  )
}

export default Cart
