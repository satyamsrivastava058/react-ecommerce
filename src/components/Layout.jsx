import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'

const Layout = () => {
  return (
    <div className="min-h-screen overflow-hidden bg-slate-50 text-slate-950 transition-colors duration-300 dark:bg-[#06080f] dark:text-white">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
