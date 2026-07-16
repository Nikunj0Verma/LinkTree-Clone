export const metadata = {
    title: "Templates | LinkTree Clone",
    description: "Browse LinkTree templates and layouts for creators and brands.",
}

const categories = [
    "All templates",
    "Fashion",
    "Health and Fitness",
    "Influencer and Creator",
    "Marketing",
]

const templates = [
    {
        name: "Hydra Juice",
        subtitle: "Your daily dose of vitamin C",
        image:
            "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?auto=format&fit=crop&w=900&q=80",
        accent: "Our drinks",
    },
    {
        name: "Katy Delma",
        subtitle: "An innovative solar design practice that brings solar energy into daily life.",
        image:
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
        accent: "Solar design",
    },
    {
        name: "Matthew Hugh",
        subtitle: "Aspiring skater with a taste for cooking.",
        image:
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=900&q=80",
        accent: "Street style",
    },
    {
        name: "Luna Studio",
        subtitle: "Modern beauty and wellness brand experiences.",
        image:
            "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
        accent: "Beauty & wellness",
    },
    {
        name: "Nova House",
        subtitle: "Minimal spaces with calm, elevated design.",
        image:
            "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
        accent: "Interior design",
    },
    {
        name: "Mika & Co.",
        subtitle: "Creative consulting for emerging brands.",
        image:
            "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
        accent: "Creative consulting",
    },
    {
        name: "Ava Lane",
        subtitle: "Editorial-inspired fashion storytelling.",
        image:
            "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=900&q=80",
        accent: "Fashion edits",
    },
    {
        name: "Studio North",
        subtitle: "Building powerful brand stories that connect.",
        image:
            "https://images.unsplash.com/photo-1491349174775-aaafddd81942?auto=format&fit=crop&w=900&q=80",
        accent: "Brand storytelling",
    },
]

export default function TemplatesPage() {
    return (
        <main className="min-h-screen bg-slate-50 px-6 py-30 sm:px-10">
            <div className="mx-auto max-w-7xl">
                <section className="text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.36em] text-slate-500">
                        Browse by category
                    </p>
                    <h1 className="mt-4 text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                        A Linktree template to suit every brand and creator
                    </h1>
                    <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-600 sm:text-lg">
                        Different Link Apps, integrations and visual styles can help you create a
                        Linktree that looks and feels like you and your brand. Explore our library
                        of custom templates to grow and connect with your audience even more
                        easily!
                    </p>
                </section>

                <div className="mt-12 grid gap-10 lg:grid-cols-[240px_minmax(0,1fr)]">
                    <aside className="space-y-3 lg:sticky lg:top-6 lg:self-start">
                        {categories.map((category, index) => (
                            <button
                                key={category}
                                className={`w-full rounded-full border px-5 py-3 text-left text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm ${
                                    index === 0
                                        ? "border-slate-950 bg-slate-950 text-white hover:bg-slate-800"
                                        : "border-slate-200 bg-white text-slate-700 hover:border-slate-950 hover:bg-slate-950 hover:text-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </aside>

                    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {templates.map((template) => (
                            <article
                                key={template.name}
                                className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_80px_rgba(15,23,42,0.08)] transition hover:-translate-y-1"
                            >
                                <div
                                    className="aspect-[4/5] bg-cover bg-center"
                                    style={{ backgroundImage: `url(${template.image})` }}
                                />
                                <div className="space-y-4 p-6">
                                    <div className="flex items-center gap-3">
                                        <div className="h-12 w-12 rounded-full border border-white/80 bg-slate-800/80" />
                                        <div>
                                            <h2 className="text-xl font-semibold text-slate-950">
                                                {template.name}
                                            </h2>
                                            <p className="text-sm text-slate-500">{template.subtitle}</p>
                                        </div>
                                    </div>
                                    <div className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition group-hover:bg-slate-950 group-hover:text-white">
                                        {template.accent}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </main>
    )
}