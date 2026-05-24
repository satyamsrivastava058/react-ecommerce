const Hero = () => {
  return (
    <section className="relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.18),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(244,114,182,0.12),_transparent_30%)] dark:bg-[radial-gradient(circle_at_top_left,_rgba(34,211,238,0.2),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(244,114,182,0.16),_transparent_30%)]" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-24">
        <div className="flex flex-col justify-center">
          <div className="mb-5 w-fit rounded-full border border-cyan-300/30 bg-cyan-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700 dark:border-cyan-300/20 dark:bg-cyan-300/10 dark:text-cyan-200">
            Weekend launch offer
          </div>
          <h1 className="max-w-3xl text-4xl font-black leading-tight text-slate-950 dark:text-white sm:text-5xl lg:text-6xl">
            Premium tech, style, and essentials in one sphere.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 dark:text-slate-300 sm:text-lg">
            Discover curated drops, smart accessories, and everyday upgrades with fast checkout and member-only pricing.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#" className="rounded-full bg-cyan-300 px-6 py-3 text-center text-sm font-bold text-slate-950 shadow-lg shadow-cyan-300/20 transition hover:bg-cyan-200">
              Shop New Deals
            </a>
            <a href="#" className="rounded-full border border-slate-200 bg-white px-6 py-3 text-center text-sm font-bold text-slate-950 shadow-sm transition hover:bg-slate-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-white dark:hover:bg-white/[0.08]">
              Explore Collections
            </a>
          </div>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border border-slate-200 bg-white/70 p-5 shadow-2xl shadow-slate-200/70 transition-colors duration-300 dark:border-white/10 dark:bg-white/[0.06] dark:shadow-black/30">
          <div className="absolute inset-x-8 top-8 rounded-3xl bg-gradient-to-r from-cyan-300 via-emerald-200 to-pink-300 p-px">
            <div className="rounded-3xl bg-white/95 p-4 dark:bg-[#0b1020]/95">
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">Flash Bundle</p>
              <p className="mt-1 text-2xl font-black text-slate-950 dark:text-white">Save up to 45%</p>
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4">
            {['Noise-Canceling Audio', 'Smart Wearables', 'Creator Gear', 'Home Upgrades'].map((item) => (
              <div key={item} className="rounded-2xl border border-slate-200 bg-white/70 p-4 backdrop-blur dark:border-white/10 dark:bg-white/[0.07]">
                <div className="mb-8 h-2 w-12 rounded-full bg-cyan-300" />
                <p className="text-sm font-semibold text-slate-950 dark:text-white">{item}</p>
              </div>
            ))}
          </div>
          <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-200/30 bg-cyan-300/15 shadow-[0_0_80px_rgba(34,211,238,0.3)]" />
        </div>
      </div>
    </section>
  )
}

export default Hero
