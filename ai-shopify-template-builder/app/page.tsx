import Image from "next/image";

const featureCards = [
  {
    title: "Structured generation",
    description:
      "Start with a prompt and get a full storefront system with sections, content, and responsive layout logic.",
    icon: "✦",
  },
  {
    title: "Live design review",
    description:
      "Refine your visual direction in real time with a preview that mirrors the final storefront experience.",
    icon: "◌",
  },
  {
    title: "Shopify-ready export",
    description:
      "Move from concept to production without reworking sections, spacing, or component structure manually.",
    icon: "↗",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Describe the vision",
    description: "Share the brand, audience, and product story in a single clear prompt.",
  },
  {
    step: "02",
    title: "Generate the storefront",
    description: "Create hero, collection, testimonials, and conversion sections in one flow.",
  },
  {
    step: "03",
    title: "Export with confidence",
    description: "Review the result and ship a polished Shopify-ready experience in minutes.",
  },
];

const stats = [
  { value: "4.9/5", label: "design satisfaction" },
  { value: "12 hrs", label: "saved per launch" },
  { value: "100%", label: "responsive by default" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(249,115,22,0.18),_transparent_32%),linear-gradient(135deg,_#fff7ed_0%,_#fff3e8_48%,_#ffedd5_100%)] text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10 lg:py-8">
        <header className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/80 px-4 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-slate-900 p-1">
              <Image src="/app-logo.svg" alt="App logo" width={44} height={44} className="h-full w-full rounded-full" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Shopify Builder</p>
              <p className="text-xs text-slate-500">AI storefront design system</p>
            </div>
          </div>
          <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">
              Features
            </a>
            <a href="#workflow" className="transition hover:text-slate-900">
              Workflow
            </a>
            <a href="#launch" className="transition hover:text-slate-900">
              Launch
            </a>
          </nav>
          <a href="#launch" className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700">
            Start building
          </a>
        </header>

        <main className="mt-6 space-y-6 lg:mt-8 lg:space-y-8">
          <section className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_24px_80px_rgba(15,23,42,0.09)] backdrop-blur lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:p-10">
            <div className="flex flex-col justify-center">
              <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-sm font-medium text-orange-700">
                <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                Built for modern commerce teams
              </div>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Create polished Shopify storefronts with clarity and speed.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Transform ideas into rich storefront experiences with AI-assisted planning, modular sections, and a refined preview workflow.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#launch" className="rounded-full bg-orange-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-500">
                  Launch your concept
                </a>
                <a href="#features" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
                  Explore the experience
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {stats.map((item) => (
                  <div key={item.label} className="rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3">
                    <p className="text-lg font-semibold text-slate-900">{item.value}</p>
                    <p className="text-sm text-slate-500">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-[1.6rem] border border-slate-200 bg-slate-950 p-4 text-white shadow-2xl lg:mt-0 lg:p-5">
              <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-300">Preview workspace</p>
                    <p className="mt-1 text-xl font-semibold">Spring campaign storefront</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium text-slate-100">
                    <Image src="/shopify-logo.svg" alt="Shopify logo" width={20} height={20} />
                    Shopify-ready
                  </div>
                </div>

                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-slate-900/70 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500">
                        <Image src="/app-logo.svg" alt="App logo" width={24} height={24} />
                      </div>
                      <div>
                        <p className="font-medium">Hero section</p>
                        <p className="text-sm text-slate-400">Clear value and CTA</p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-2xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Collection blocks</p>
                    <p className="mt-2 font-medium">Reusable and editable</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Product narrative</p>
                    <p className="mt-2 font-medium">Engaging and premium</p>
                  </div>
                  <div className="rounded-2xl bg-slate-900/70 p-4">
                    <p className="text-sm text-slate-400">Export workflow</p>
                    <p className="mt-2 font-medium">Theme files in one pass</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="grid gap-5 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <article key={feature.title} className="rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.05)] backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-xl text-orange-600">
                  {feature.icon}
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </section>

          <section id="workflow" className="rounded-[2rem] border border-slate-200/80 bg-slate-950 p-8 text-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-orange-300">Workflow</p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  A simple flow from prompt to polished storefront export.
                </h2>
              </div>
              <a href="#launch" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
                See the full flow
              </a>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {workflowSteps.map((step) => (
                <div key={step.step} className="rounded-[1.25rem] border border-white/10 bg-white/10 p-5">
                  <p className="text-sm font-semibold text-orange-300">{step.step}</p>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="launch" className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-[0_16px_60px_rgba(15,23,42,0.05)] backdrop-blur lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-orange-600">Launch</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                  Start building a storefront experience that feels premium from day one.
                </h2>
              </div>
              <a href="#" className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700">
                Start the experience
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
