"use client"
import React from "react"
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname=usePathname();
  const showNavbar=["/","/generate","/marketplace","/learn","/pricing","/template"].includes(pathname);
  const links = [
    { name: "Products", href: "." },
    { name: "Templates", href: "/template" },
    { name: "Marketplace", href: "/marketplace" },
    { name: "Learn", href: "/learn" },
    { name: "Pricing", href: "/pricing" },
  ]

  return (
    <>{ showNavbar && <nav className="fixed inset-x-6 top-6 z-50">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between gap-6 rounded-full bg-white/95 px-6 py-4 shadow-[0_25px_80px_rgba(15,23,42,0.18)] backdrop-blur-xl border border-slate-200/80">
          <a href="/" className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-tight text-slate-950">Linktree*</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-sm text-slate-700 relative">
            {links.map((link) =>
              link.name === "Products" ? (
                <div key={link.name} className="relative group">
                  <a
                    href={link.href}
                    className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-slate-900 transition hover:bg-slate-100"
                  >
                    {link.name}
                  </a>

                  <div className="pointer-events-none opacity-0 invisible group-hover:visible group-hover:pointer-events-auto group-hover:opacity-100 transition-all duration-200 ease-out absolute left-80 top-full z-40 mt-6 w-[1200px] -translate-x-1/2 rounded-[32px] bg-white p-6 shadow-2xl border border-slate-200/80">
                    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr_1fr]">
                      <div className="space-y-4 border-r border-slate-200/80 pr-6">
                        <button className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-200">
                          <span>Link in bio + tools</span>
                          <span className="text-slate-500">→</span>
                        </button>
                        <button className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-200">
                          <span>Manage your social media</span>
                          <span className="text-slate-500">→</span>
                        </button>
                        <button className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-200">
                          <span>Grow and engage your audience</span>
                          <span className="text-slate-500">→</span>
                        </button>
                        <button className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-200">
                          <span>Monetize your following</span>
                          <span className="text-slate-500">→</span>
                        </button>
                        <button className="flex w-full items-center justify-between rounded-2xl bg-slate-100 px-4 py-4 text-left text-sm font-medium text-slate-900 hover:bg-slate-200">
                          <span>Measure your success</span>
                          <span className="text-slate-500">→</span>
                        </button>
                      </div>

                      <div className="space-y-4 border-r border-slate-200/80 px-6">
                        <div>
                          <p className="text-sm font-semibold text-slate-900">Link shortener</p>
                          <p className="mt-2 text-sm text-slate-500">Create trackable, shareable short links.</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">QR code generator</p>
                          <p className="mt-2 text-sm text-slate-500">Turn links into scannable QR codes.</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">Canva Background Editor</p>
                          <p className="mt-2 text-sm text-slate-500">Import custom designs from Canva into your profile.</p>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">Linktree for every social platform</p>
                          <p className="mt-2 text-sm text-slate-500">Grow and engage your audience everywhere.</p>
                        </div>
                      </div>

                      <div className="rounded-[28px] bg-slate-950 p-4 text-slate-50">
                        <div className="rounded-3xl bg-gradient-to-r from-sky-600 to-indigo-600 p-4">
                          <div className="h-40 rounded-3xl bg-[url('https://linktr.ee/_marketing/_next/image?url=%2Fimages%2Fproduct%2Ffeatured.avif&w=640&q=75')] bg-cover bg-center" />
                        </div>
                        <div className="mt-4">
                          <p className="text-sm uppercase tracking-[0.24em] text-sky-300">Featured</p>
                          <h3 className="mt-3 text-lg font-semibold">Join 70M+ using Linktree</h3>
                          <p className="mt-2 text-sm text-slate-300">One link to share everything you create, curate, and sell across all your socials.</p>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100">
                            Instagram
                          </span>
                          <span className="inline-flex items-center rounded-full bg-white/10 px-3 py-2 text-xs font-semibold text-slate-100">
                            TikTok
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="rounded-full px-3 py-2 transition-colors hover:bg-slate-100 hover:text-slate-900"
                >
                  {link.name}
                </a>
              )
            )}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-800 transition hover:bg-slate-200 md:inline-flex"
            >
              Log in
            </a>
            <a
              href="/signup"
              className="hidden rounded-full bg-slate-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:scale-[1.02] md:inline-flex"
            >
              Sign up free
            </a>
          </div>
        </div>
      </div>
    </nav> }</>
  )
}

export default Navbar