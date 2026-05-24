import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import useCart from '../hooks/useCart'
import useTheme from '../hooks/useTheme'
import IconButton from './IconButton'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Products', path: '/products' },
  { label: 'Cart', path: '/cart' },
]

const SearchIcon = () => (
  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="m21 21-4.35-4.35M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)

const MenuIcon = ({ open }) => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    {open ? (
      <path d="M6 6l12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    ) : (
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    )}
  </svg>
)

const CartIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M6.4 6h14l-1.7 8.5a2 2 0 0 1-2 1.6H8.2a2 2 0 0 1-2-1.7L5 3H2.8"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM17 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z" fill="currentColor" />
  </svg>
)

const ProfileIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20 20a8 8 0 0 0-16 0M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)

const SunIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M12 4V2M12 22v-2M4 12H2M22 12h-2M5.64 5.64 4.22 4.22M19.78 19.78l-1.42-1.42M18.36 5.64l1.42-1.42M4.22 19.78l1.42-1.42M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
)

const MoonIcon = () => (
  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path
      d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
)

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const { totalItems } = useCart()
  const { isDark, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl transition-colors duration-300 dark:border-white/10 dark:bg-[#06080f]/85">
      <nav className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex min-w-max items-center gap-3" aria-label="ShopSphere home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300 text-sm font-black text-slate-950 shadow-lg shadow-cyan-300/20">
            SS
          </span>
          <span className="text-lg font-semibold tracking-wide text-slate-950 dark:text-white">ShopSphere</span>
        </Link>

        <div className="hidden flex-1 items-center justify-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition hover:text-slate-950 dark:hover:text-white ${
                  isActive ? 'text-cyan-600 dark:text-cyan-200' : 'text-slate-600 dark:text-slate-300'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <form className="relative ml-auto hidden w-full max-w-xs md:block">
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
            <SearchIcon />
          </span>
          <input
            type="search"
            placeholder="Search products"
            className="h-11 w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-11 pr-4 text-sm text-slate-950 outline-none transition placeholder:text-slate-500 focus:border-cyan-400/60 focus:bg-white dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:focus:border-cyan-300/50 dark:focus:bg-white/[0.09]"
          />
        </form>

        <div className="hidden items-center gap-3 sm:flex">
          <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
            {isDark ? <SunIcon /> : <MoonIcon />}
          </IconButton>
          <Link
            to="/cart"
            aria-label="Cart"
            title="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-400/50 hover:bg-cyan-50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10 dark:hover:text-white"
          >
            <CartIcon />
            {totalItems > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-cyan-300 px-1 text-[11px] font-black text-slate-950">
                {totalItems}
              </span>
            )}
          </Link>
          <IconButton label="Profile">
            <ProfileIcon />
          </IconButton>
        </div>

        <IconButton label="Toggle menu" className="lg:hidden" onClick={() => setIsOpen((value) => !value)}>
          <MenuIcon open={isOpen} />
        </IconButton>
      </nav>

      {isOpen && (
        <div className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 transition-colors duration-300 dark:border-white/10 dark:bg-[#090c15] lg:hidden">
          <form className="relative mb-4 md:hidden">
            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-500">
              <SearchIcon />
            </span>
            <input
              type="search"
              placeholder="Search products"
              className="h-11 w-full rounded-full border border-slate-200 bg-slate-100 py-2 pl-11 pr-4 text-sm text-slate-950 outline-none placeholder:text-slate-500 focus:border-cyan-400/60 dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:focus:border-cyan-300/50"
            />
          </form>
          <div className="grid gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-sm font-medium hover:bg-slate-100 dark:hover:bg-white/[0.06] ${
                    isActive ? 'bg-cyan-100 text-cyan-700 dark:bg-cyan-300/10 dark:text-cyan-200' : 'text-slate-700 dark:text-slate-200'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex gap-3 sm:hidden">
            <IconButton label={isDark ? 'Switch to light mode' : 'Switch to dark mode'} onClick={toggleTheme}>
              {isDark ? <SunIcon /> : <MoonIcon />}
            </IconButton>
            <Link
              to="/cart"
              aria-label="Cart"
              title="Cart"
              onClick={() => setIsOpen(false)}
              className="relative grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:border-cyan-400/50 hover:bg-cyan-50 hover:text-slate-950 dark:border-white/10 dark:bg-white/[0.06] dark:text-slate-200 dark:hover:border-cyan-300/40 dark:hover:bg-cyan-300/10 dark:hover:text-white"
            >
              <CartIcon />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-cyan-300 px-1 text-[11px] font-black text-slate-950">
                  {totalItems}
                </span>
              )}
            </Link>
            <IconButton label="Profile">
              <ProfileIcon />
            </IconButton>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
