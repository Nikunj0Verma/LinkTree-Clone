export default function MarketplacePage() {
  return (
    <main className="bg-slate-50 text-slate-950">
      <section className="px-6 py-34 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
              Marketplace
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Discover templates, videos, and link enhancements.
            </h1>
            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              Browse premium assets for your Linktree clone. Add new styles,
              curated content blocks, shop icons, and themed landing page packs
              with one click.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-[2fr_1fr]">
            <div className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <label htmlFor="marketplace-search" className="sr-only">
                Search marketplace
              </label>
              <div className="flex gap-3">
                <input
                  id="marketplace-search"
                  type="search"
                  placeholder="Search templates, videos, icons..."
                  className="w-full rounded-[1.5rem] border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-900 outline-none focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
                />
                <button className="inline-flex items-center justify-center rounded-[1.5rem] bg-lime-400 px-6 py-4 text-sm font-semibold text-slate-950 transition hover:bg-lime-300">
                  Search
                </button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.75rem] bg-white p-5 border border-slate-200 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  Trending
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  Link Templates
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white p-5 border border-slate-200 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                  New
                </p>
                <p className="mt-3 text-2xl font-semibold text-slate-950">
                  Video Packs
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
                Featured collection
              </p>
              <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                Editor-picked marketplace items
              </h2>
            </div>
            <button className="inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-800">
              Browse all products
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-lime-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-lime-700">
                Premium
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                Ceramic Studio Theme
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                A polished Linktree page theme built for creators, coaches, and
                small studios with video highlights and custom action buttons.
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-950">$24</span>
                <button className="rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-lime-300">
                  View item
                </button>
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-800">
                Video
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                Animated Link Previews
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Set up eye-catching preview cards with motion, brand colors, and
                interactive hover states in minutes.
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-950">$18</span>
                <button className="rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-lime-300">
                  View item
                </button>
              </div>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-violet-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-violet-800">
                Bundle
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">
                Creator Boost Pack
              </h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Includes custom social icons, profile cards, and landing page
                sections to elevate your Linktree experience.
              </p>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-lg font-bold text-slate-950">$32</span>
                <button className="rounded-full bg-lime-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-lime-300">
                  View item
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}