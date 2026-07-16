"use client"
import ImageCarousel from './components/carousel'
import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const [text, setText] = useState("")
  const router=useRouter()
  const createTree=() => {
    router.push(`/generate?handle=${text}`)
  }
  
  return (
    <main className="text-slate-950">
      <section className="min-h-[800px] bg-[#d0ea13]">
        <div className="mx-9 max-w-8xl px-6 sm:px-8">
          <div className="grid gap-20 items-center lg:grid-cols-[1.02fr_0.98fr]">
            <div className="max-w-2xl space-y-10">
              <div className="space-y-6">
                <h1 className="text-5xl font-extrabold leading-[0.92] tracking-[-0.04em] sm:text-6xl md:text-[5.5rem] text-[rgb(37,79,26)]">
                  A link in bio built for you.
                </h1>
                <p className="text-base leading-8 text-slate-950/90 sm:text-xl">
                  Join 70M+ people using Linktree for their link in bio. One link to help you share everything you create,
                  curate and sell from your Instagram, TikTok, Twitter, YouTube and other social media profiles.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-[1.7fr_1fr]">
                <div className="flex h-14 items-center rounded-[1rem] border border-white/90 bg-white px-5 text-slate-950 shadow-sm">
                  <span className="text-base text-slate-600 sm:text-xl">linktr.ee/</span>
                  <input
                  value={text}
                  onChange={(e)=>{setText(e.target.value)}}
                    id="hero-link"
                    type="text"
                    className="w-full border-none bg-transparent text-base text-slate-600 outline-none placeholder:text-slate-400"
                  />
                </div>

                <button onClick={()=>createTree()} className="h-14 rounded-[1.5rem] bg-[rgb(37,79,26)] px-6 text-base font-semibold text-white shadow-lg shadow-slate-950/20 transition duration-200 hover:-translate-y-0.5">
                  Get started for free
                </button>
              </div>
            </div>

            <div>
              <ImageCarousel />
            </div>
          </div>
        </div>
      </section>
      
<section className="min-h-[800px] bg-[#1860f0]">
  <div className="mx-9 max-w-8xl px-6 sm:px-8 py-20">
    <div className="grid gap-16 items-center lg:grid-cols-[1.02fr_0.98fr]">
      <div className="relative">
        <div className="relative mx-auto max-w-[420px] overflow-hidden rounded-[2.5rem] bg-slate-950 shadow-[0_35px_70px_rgba(0,0,0,0.22)]">
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            className="h-[520px] w-full object-cover"
          >
            <source
              src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.mp4"
              type='video/mp4; codecs="hvc1"'
            />
            <source
              src="https://assets.production.linktr.ee/static/curate/customise_your_linktree.webm"
              type="video/webm"
            />
          </video>
          <div className="absolute bottom-6 left-6 right-6 rounded-[2rem] bg-white/90 p-5 shadow-lg shadow-slate-950/20">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-950">
              Studio Clay
            </p>
            <p className="mt-3 text-sm leading-6 text-slate-700">
              Customize every detail of your landing page with video-driven style and seamless link management.
            </p>
          </div>
        </div>

        <div className="absolute right-0 top-1/3 flex flex-col gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-950 font-bold">
            IG
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-950 font-bold">
            TT
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400 text-slate-950 font-bold">
            P
          </div>
        </div>
      </div>

      <div className="space-y-8 text-white">
        <div className="max-w-2xl space-y-4">
          <h2 className="text-5xl font-extrabold tracking-[-0.04em] sm:text-6xl">
            Create and customize your Linktree in minutes
          </h2>
          <p className="text-base leading-8 text-white/85 sm:text-lg">
            Connect all your content across social media, websites, stores and more in one link in bio.
            Customize every detail or let Linktree automatically enhance it to match your brand and drive more clicks.
          </p>
        </div>
<form action="/generate">
        <button
          className="inline-flex h-14 items-center justify-center rounded-full bg-lime-400 px-8 text-base font-semibold text-slate-950 shadow-lg shadow-lime-400/30 transition duration-200 hover:-translate-y-0.5"
          >
          Get started for free
        </button>
          </form>
      </div>
    </div>
  </div>
</section>
    </main>
  )
}