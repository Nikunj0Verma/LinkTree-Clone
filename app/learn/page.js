export default function LearnPage() {
  return (
    <main className="bg-slate-50 text-slate-950">
      <section className="px-6 py-34 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-lime-500">
              Learn
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
              Learn how to make your Linktree page work harder
            </h1>
            <p className="text-base leading-7 text-slate-600 sm:text-lg">
              Follow simple lessons, templates, and growth ideas designed for creators,
              entrepreneurs, and brands who want a better link in bio experience.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div className="space-y-8">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
                <p className="text-sm uppercase tracking-[0.25em] text-lime-500">
                  Featured lesson
                </p>
                <h2 className="mt-4 text-3xl font-bold text-slate-950">
                  Launch a polished Linktree page in minutes
                </h2>
                <p className="mt-4 text-sm leading-6 text-slate-600">
                  Step through guided layouts, button copy examples, and profile tips
                  built to help your audience click, engage, and convert.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <button className="inline-flex h-14 items-center justify-center rounded-full bg-lime-400 px-8 text-base font-semibold text-slate-950 shadow-lg shadow-lime-400/30 transition hover:bg-lime-300">
                    Start learning
                  </button>
                  <a
                    href="#courses"
                    className="inline-flex h-14 items-center justify-center rounded-full border border-slate-200 bg-white px-8 text-base font-semibold text-slate-950 transition hover:bg-slate-100"
                  >
                    View course list
                  </a>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                    Module 1
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                    Setup & positioning
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Learn how to organize your links, profile text, and CTA buttons
                    to make every click count.
                  </p>
                </div>

                <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                    Module 2
                  </p>
                  <h3 className="mt-4 text-2xl font-semibold text-slate-950">
                    Design & brand
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    Discover color, fonts, and layout ideas that keep your page
                    aligned with your brand and audience.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-6">
              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-lime-500">
                  Why learn here
                </p>
                <ul className="mt-6 space-y-4 text-sm text-slate-600">
                  <li className="rounded-3xl bg-white p-4">Practical steps for real Linktree pages</li>
                  <li className="rounded-3xl bg-white p-4">Modern examples with video and shop blocks</li>
                  <li className="rounded-3xl bg-white p-4">Quick wins for clicks, followers, and sales</li>
                </ul>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
                <p className="text-sm uppercase tracking-[0.2em] text-lime-500">
                  Quick start
                </p>
                <div className="mt-5 space-y-4">
                  <div className="rounded-3xl bg-white p-4">
                    <p className="text-sm font-semibold text-slate-950">Choose a goal</p>
                    <p className="text-sm text-slate-600">Link growth, sales, or brand building.</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4">
                    <p className="text-sm font-semibold text-slate-950">Pick a layout</p>
                    <p className="text-sm text-slate-600">Select a template that matches your style.</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4">
                    <p className="text-sm font-semibold text-slate-950">Publish with confidence</p>
                    <p className="text-sm text-slate-600">Share your link and start tracking clicks.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div id="courses" className="mt-14 grid gap-6 lg:grid-cols-3">
            <article className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-lime-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-lime-700">
                Lesson
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">Profile optimization</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Build a clear, compelling profile that helps your audience find the right link fast.
              </p>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-cyan-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-800">
                Lesson
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">Content sequencing</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Learn how to arrange your links so visitors see the most important offers first.
              </p>
            </article>

            <article className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 shadow-[0_35px_70px_rgba(15,23,42,0.08)]">
              <span className="inline-flex rounded-full bg-violet-400/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-violet-800">
                Lesson
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-slate-950">Analytics & growth</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Track clicks, improve link performance, and turn insights into more engagement.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}