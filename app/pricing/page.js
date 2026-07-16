export default function PricingPage() {
  return (
    <main className="bg-slate-50 text-slate-950">
      <section className="px-6 py-34 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
              Pricing
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Choose a plan that grows with your Linktree page
            </h1>
            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              Simple pricing for creators, entrepreneurs, and businesses. Start free, upgrade for advanced design tools and analytics.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl space-y-12">
          <div className="grid gap-6 lg:grid-cols-3">
            <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Starter
              </p>
              <h2 className="mt-5 text-3xl font-bold text-slate-950">$0</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Perfect for new creators who want a polished Linktree page with essential link sharing.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-slate-600">
                <li className="rounded-3xl bg-slate-50 p-4">Unlimited links</li>
                <li className="rounded-3xl bg-slate-50 p-4">Basic design themes</li>
                <li className="rounded-3xl bg-slate-50 p-4">Simple analytics</li>
              </ul>
              <button className="mt-8 w-full rounded-full bg-slate-100 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
                Choose Starter
              </button>
            </article>

            <article className="rounded-[2rem] border border-lime-400/30 bg-white p-8 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.25em] text-lime-600">
                Pro
              </p>
              <h2 className="mt-5 text-3xl font-bold text-slate-950">$12/mo</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Best for creators who want advanced link tools, video features, and stronger conversion options.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-slate-600">
                <li className="rounded-3xl bg-slate-50 p-4">Custom themes & fonts</li>
                <li className="rounded-3xl bg-slate-50 p-4">Video backgrounds</li>
                <li className="rounded-3xl bg-slate-50 p-4">Priority analytics</li>
              </ul>
              <button className="mt-8 w-full rounded-full bg-lime-400 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-lime-300">
                Choose Pro
              </button>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <p className="text-sm uppercase tracking-[0.25em] text-slate-500">
                Agency
              </p>
              <h2 className="mt-5 text-3xl font-bold text-slate-950">$24/mo</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Designed for teams and brands who need multiple pages, advanced commerce links, and full customization.
              </p>
              <ul className="mt-8 space-y-3 text-sm text-slate-600">
                <li className="rounded-3xl bg-slate-50 p-4">Multiple page management</li>
                <li className="rounded-3xl bg-slate-50 p-4">Commerce & shop blocks</li>
                <li className="rounded-3xl bg-slate-50 p-4">Dedicated support</li>
              </ul>
              <button className="mt-8 w-full rounded-full border border-slate-200 bg-slate-100 px-5 py-4 text-sm font-semibold text-slate-950 transition hover:bg-slate-200">
                Choose Agency
              </button>
            </article>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.7fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
                  Compare
                </p>
                <h2 className="mt-3 text-3xl font-bold text-slate-950">
                  Everything you need to know before you upgrade
                </h2>
              </div>
              <div className="space-y-4 text-sm text-slate-600">
                <p className="rounded-3xl bg-slate-50 p-4">
                  All plans include unlimited links, mobile-ready profiles, and secure hosting.
                </p>
                <p className="rounded-3xl bg-slate-50 p-4">
                  Switch plans anytime and keep your page looking sharp on every device.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}