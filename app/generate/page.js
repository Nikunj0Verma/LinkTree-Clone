"use client";
import { ToastContainer, toast } from "react-toastify";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
export default function Generate() {

  const searchParams= useSearchParams();
  // const [link, setlink] = useState("")
  // const [linktext, setlinktext] = useState("")
  const [links, setLinks] = useState([{ link: "", linktext: "" }]);
  const [handle, sethandle] = useState(searchParams.get('handle'));
  const [pic, setpic] = useState("");
  const [desc, setdesc] = useState("")

  const handlechange = (index, link, linktext) => {
    setLinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i === index) {
          return { link, linktext };
        } else {
          return item;
        }
      });
    });
  };

  const addLink = () => {
    setLinks(links.concat([{ link: "", linktext: "" }]));
  };

  const submitLinks = async () => {
    const myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");

    const raw = JSON.stringify({
      links: links,
      handle: handle,
      pic: pic,
      desc: desc,
    });

    console.log(raw);

    const requestOptions = {
      method: "POST",
      headers: myHeaders,
      body: raw,
      redirect: "follow",
    };

    const r = await fetch("http://localhost:3000/api/add", requestOptions);
    const result = await r.json();
    if(result.success){
      toast.success(result.message);
      setLinks([{ link: "", linktext: "" }])
      setpic("")
      sethandle("")
    }
    else if(!handle){
      toast.warning(result.message)
    }
    else{
      toast.error(result.message)
    }
  };
  return (
    <main className="min-h-screen bg-[#225ac0] text-slate-950">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 py-5">
        <ToastContainer />
        <section className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-10">
            {/* <div className="max-w-xl space-y-6">
              <h1 className="text-5xl font-extrabold tracking-[-0.04em] sm:text-5xl">
                Create your Bittree
              </h1>
              <p className="text-base leading-8 text-slate-900/75 sm:text-lg">
                Build a beautiful landing page with your handle, links, and profile image in minutes.
              </p>
            </div> */}

            <div className="space-y-6 rounded-[2rem] bg-white/90 p-6 shadow-[0_24px_80px_-30px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/10">
              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-700">
                  Step 1: Claim your Handle
                </p>
                <input
                  onChange={(e) => {
                    sethandle(e.target.value);
                  }}
                  value={handle || ""}
                  type="text"
                  placeholder="Choose a Handle"
                  className="w-full rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                />
              </div>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-700">
                  Step 2: Add Links
                </p>
                {links &&
                  links.map((item, index) => {
                    return (
                      <div
                        key={index}
                        className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]"
                      >
                        <input
                          onChange={(e) => {
                            handlechange(index, e.target.value, item.linktext);
                          }}
                          value={item.link || ""}
                          type="text"
                          placeholder="Enter link"
                          className="rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                        />
                        <input
                          onChange={(e) => {
                            handlechange(index, item.link, e.target.value);
                          }}
                          value={item.linktext || ""}
                          type="text"
                          placeholder="Enter link text"
                          className="rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                        />
                      </div>
                    );
                  })}
              </div>
              <button
                onClick={() => {
                  addLink();
                }}
                className="rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                + Add Link
              </button>

              <div className="space-y-3">
                <p className="text-sm font-semibold text-slate-700">
                  Step 3: Add Picture and Description
                </p>
                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <input
                    onChange={(e) => {
                      setpic(e.target.value);
                    }}
                    value={pic || ""}
                    type="text"
                    placeholder="Enter link to your Picture"
                    className="rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                  />
                  <input
                    onChange={(e) => {
                      setdesc(e.target.value);
                    }}
                    value={desc || ""}
                    type="text"
                    placeholder="Enter Description"
                    className="rounded-full border border-slate-200 bg-slate-50 px-5 py-4 text-base text-slate-950 outline-none transition focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                  />
                  <button
                    disabled={pic=="" || handle=="" || links[0].linktext==""}
                    onClick={() => {
                      submitLinks();
                    }}
                    className="disabled:bg-slate-700 rounded-full bg-slate-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-slate-800"
                  >
                    Create your BitLink
                  </button>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-[1.75rem] bg-white/90 px-5 py-4 text-center shadow-sm ring-1 ring-slate-900/5">
                <p className="text-sm font-semibold text-slate-950">
                  Fast setup
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/90 px-5 py-4 text-center shadow-sm ring-1 ring-slate-900/5">
                <p className="text-sm font-semibold text-slate-950">
                  Share links
                </p>
              </div>
              <div className="rounded-[1.75rem] bg-white/90 px-5 py-4 text-center shadow-sm ring-1 ring-slate-900/5">
                <p className="text-sm font-semibold text-slate-950">
                  Mobile friendly
                </p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-8 top-10 h-40 w-40 rounded-full" />
            <div className="relative overflow-hidden rounded-[2.5rem] ">
              <img
                src="https://linktr.ee/universal-login/assets/banner-login-desktop.fcb1e96c0e260f25.webp"
                alt="Profile preview"
                className="h-[900px] w-[1200px] object-cover"
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
