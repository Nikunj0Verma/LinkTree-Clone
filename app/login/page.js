"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleSubmit = (event) => {
    event.preventDefault()
    router.push("/")
  }

  return (
    <main className="min-h-screen bg-slate-50 text-slate-950">
      <section className="relative flex min-h-screen items-center justify-center px-6 py-16 sm:px-8">
        <form action="/">
        <button
          className="absolute right-6 top-6 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-slate-100"
          >
          Back
        </button>
            </form>
        <div className="w-full max-w-md rounded-[2rem] border border-slate-200 bg-white p-8 shadow-[0_35px_70px_rgba(15,23,42,0.12)]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Login</p>
            <h1 className="text-3xl font-extrabold sm:text-4xl">
              Access your Linktree dashboard
            </h1>
            <p className="text-sm leading-6 text-slate-600">
              Sign in to manage your links, customize your page, and explore templates.
            </p>
          </div>

          <form className="mt-10 space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label htmlFor="email" className="text-sm font-semibold text-slate-700">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
                required
              />
            </div>

            <div className="space-y-2">
              <label htmlFor="password" className="text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-4 text-sm text-slate-900 outline-none transition focus:border-lime-400 focus:ring-2 focus:ring-lime-400/20"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-full bg-lime-400 px-5 py-4 text-base font-semibold text-slate-950 transition hover:bg-lime-300"
            >
              Sign in
            </button>
          </form>

          <div className="mt-8 rounded-[1.75rem] border border-slate-200 bg-slate-50 px-6 py-5 text-sm text-slate-600">
            <p className="leading-6">
              Need an account?{" "}
              <a href="/signup" className="font-semibold text-slate-950 underline decoration-lime-400">
                Create one
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}