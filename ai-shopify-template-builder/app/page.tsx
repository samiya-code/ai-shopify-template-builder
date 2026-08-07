import Image from "next/image";

const featureCards = [
  {
    title: "Instant structure",
    description:
      "Describe the brand and the app generates a clean page system with responsive sections and reusable patterns.",
    icon: "✦",
  },
  {
    title: "Design-ready previews",
    description:
      "Test layouts, swap content, and refine the storefront experience before exporting anything.",
    icon: "◌",
  },
  {
    title: "Shopify-ready output",
    description:
      "Turn polished concepts into structured theme files, sections, and templates without manual cleanup.",
    icon: "↗",
  },
];

const workflowSteps = [
  {
    step: "01",
    title: "Shape the brief",
    description: "Capture the product story, audience, and visual direction in one prompt.",
  },
  {
    step: "02",
    title: "Generate the experience",
    description: "Create a complete storefront system with content blocks, navigation, and imagery.",
  },
  {
    step: "03",
    title: "Ship with confidence",
    description: "Review, refine, and export a Shopify-ready theme that feels production-ready.",
  },
];

const metrics = [
  { value: "4.9/5", label: "designer satisfaction" },
  { value: "12 hrs", label: "saved per launch" },
  { value: "100%", label: "responsive by default" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(99,102,241,0.16),_transparent_35%),linear-gradient(135deg,_#f8f7ff_0%,_#f5f7ff_45%,_#eef2ff_100%)] text-slate-900">
      <div className="mx-auto flex max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/75 px-4 py-3 shadow-[0_10px_40px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-slate-900 p-1">
              <Image src="/app-logo.svg" alt="App logo" width={44} height={44} className="h-full w-full rounded-full" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">Shopify Builder</p>
              <p className="text-xs text-slate-500">AI-driven storefront system</p>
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
          <a
            href="#launch"
            className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Start building
          </a>
        </header>

        <main className="mt-8 space-y-8">
          <section className="grid gap-8 rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-[0_24px_80px_rgba(15,23,42,0.09)] backdrop-blur lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
            <div className="flex flex-col justify-center">
              <div className="mb-4 flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                New design system for fast-moving teams
              </div>
              <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                Build and refine Shopify storefronts with a clearer creative workflow.
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                Launch polished product stories faster with AI-assisted planning, responsive sections, and export-ready output built for modern commerce.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#launch"
                  className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Start building
                </a>
                <a
                  href="#features"
                  className="rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  See the system
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                {metrics.map((metric) => (
                  <div key={metric.label} className="rounded-2xl border border-slate-200 bg-slate-50/80 px-4 py-3">
                    <p className="text-lg font-semibold text-slate-900">{metric.value}</p>
                    <p className="text-sm text-slate-500">{metric.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.75rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-2xl">
              <div className="rounded-[1.25rem] border border-white/10 bg-white/10 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-slate-300">Live storefront</p>
                    <p className="mt-1 text-xl font-semibold">Summer collection concept</p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-2 text-sm font-medium text-slate-100">
                    <Image src="/shopify-logo.svg" alt="Shopify logo" width={20} height={20} />
                    Shopify-ready
                  </div>
                </div>
                <div className="mt-6 space-y-3">
                  <div className="rounded-2xl bg-white/10 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500">
                        <Image src="/app-logo.svg" alt="App logo" width={24} height={24} />
                      </div>
                      <div>
                        <p className="font-medium">Hero experience</p>
                        <p className="text-sm text-slate-300">Bold narrative and clear conversion path</p>
                      </div>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-sm text-slate-400">Section system</p>
                      <p className="mt-2 font-medium">Reusable and editable</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/70 p-4">
                      <p className="text-sm text-slate-400">Export flow</p>
                      <p className="mt-2 font-medium">Theme files in one step</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="features" className="grid gap-5 lg:grid-cols-3">
            {featureCards.map((feature) => (
              <article key={feature.title} className="rounded-[1.5rem] border border-slate-200/80 bg-white/80 p-6 shadow-[0_16px_60px_rgba(15,23,42,0.05)] backdrop-blur">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-xl text-indigo-600">
                  {feature.icon}
                </div>
                <h2 className="mt-4 text-xl font-semibold text-slate-900">{feature.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </section>

          <section id="workflow" className="rounded-[2rem] border border-slate-200/80 bg-slate-950 p-8 text-white shadow-[0_24px_80px_rgba(15,23,42,0.12)] lg:p-10">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-300">Workflow</p>
                <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                  A calm system that keeps the work moving from idea to export.
                </h2>
              </div>
              <a href="#launch" className="rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20">
                See the full flow
              </a>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {workflowSteps.map((step) => (
                <div key={step.step} className="rounded-[1.25rem] border border-white/10 bg-white/10 p-5">
                  <p className="text-sm font-semibold text-indigo-300">{step.step}</p>
                  <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-300">{step.description}</p>
                </div>
              ))}
            </div>
          </section>

          <section id="launch" className="rounded-[2rem] border border-slate-200/80 bg-white/80 p-8 shadow-[0_16px_60px_rgba(15,23,42,0.05)] backdrop-blur lg:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.3em] text-indigo-600">Launch</p>
                <h2 className="mt-2 text-3xl font-semibold text-slate-950">
                  Build your first storefront system with clarity and momentum.
                </h2>
              </div>
              <a
                href="#"
                className="rounded-full bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Start the experience
              </a>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}
