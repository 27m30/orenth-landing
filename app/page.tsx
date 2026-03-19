function DecisionMockUI() {
  return (
    <div className="mt-10 rounded-[32px] border border-zinc-800 bg-zinc-900/80 p-6 shadow-2xl shadow-black/30">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-2xl border border-zinc-800 bg-black p-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Meeting Close</p>
              <h3 className="mt-1 text-lg font-medium text-white">4 items unresolved</h3>
            </div>
            <div className="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300">
              Close blocked
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {[
              {
                title: "Ship feature A vs B",
                status: "No decision",
                actionA: "Decide",
                actionB: "Defer",
              },
              {
                title: "Assign onboarding owner",
                status: "No owner",
                actionA: "Assign",
                actionB: "Review",
              },
              {
                title: "Pricing update",
                status: "No deadline",
                actionA: "Set date",
                actionB: "Review",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-white">{item.title}</p>
                    <p className="mt-1 text-xs text-red-400">{item.status}</p>
                  </div>
                  <div className="rounded-full border border-zinc-800 px-2 py-1 text-[11px] text-zinc-500">
                    Incomplete
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button className="rounded-lg bg-zinc-800 px-3 py-1.5 text-xs text-zinc-200">
                    {item.actionA}
                  </button>
                  <button className="rounded-lg border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400">
                    {item.actionB}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-red-900 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            Blocking close until decisions are made
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-800 bg-black p-5">
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">Decision Log</p>
              <h3 className="mt-1 text-lg font-medium text-white">Recent decisions</h3>
            </div>
            <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              Searchable
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {[
              {
                title: "Launch Feature B",
                meta: "Owner: Alex • Due: Mar 28",
                why: "Chosen for shorter implementation path.",
              },
              {
                title: "Delay pricing change",
                meta: "Owner: Sarah • Due: Apr 2",
                why: "Deferred pending retention cohort review.",
              },
              {
                title: "Prioritize inbound leads",
                meta: "Owner: Mike • Due: Today",
                why: "Higher near-term revenue impact than outbound motion.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
                <p className="text-sm font-medium text-white">{item.title}</p>
                <p className="mt-1 text-xs text-zinc-500">{item.meta}</p>
                <p className="mt-2 text-xs leading-6 text-zinc-400">{item.why}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function OrenthLandingPage() {
  const patterns = [
    "Discussions end. Decisions don’t.",
    "If more than one person owns it, nobody owns it.",
    "The real meeting happens after the meeting.",
    "Teams repeat the same conversation for months.",
    "If you can’t find the decision, it doesn’t exist.",
  ];

  const rules = [
    "Every item must be marked: decided or explicitly deferred",
    "Exactly one owner — no groups, no roles",
    "A deadline is required",
    "One-sentence rationale recorded at the moment of decision",
  ];

  const mvp = [
    {
      title: "Forced close-out",
      text: "Meetings cannot end while items are unresolved. Each item must have a decision, an owner, and a deadline.",
    },
    {
      title: "Single-owner enforcement",
      text: "The system rejects shared ownership. One name, unambiguous responsibility.",
    },
    {
      title: "Searchable decision log",
      text: "What was decided, who owns it, why, and by when — retrievable anytime.",
    },
  ];

  const beforeItems = [
    "Meeting ends with vague agreement",
    "Action items assigned to 'the team'",
    "Follow-up meeting gets scheduled",
    "Reasoning lives in memory or DMs",
    "Same issue returns next week",
  ];

  const afterItems = [
    "Each item is decided or explicitly deferred",
    "One owner is required for every commitment",
    "Deadline is captured before close-out",
    "Decision and rationale enter a searchable log",
    "Teams move forward instead of relitigating",
  ];

  const demoSteps = [
    {
      title: "Someone clicks End Meeting",
      text: "Orenth checks whether every open item has a decision, one owner, and a deadline.",
    },
    {
      title: "Close is blocked if anything is incomplete",
      text: "The system surfaces unresolved items immediately instead of letting ambiguity leave the room.",
    },
    {
      title: "The meeting closes only when commitment is real",
      text: "What gets recorded is clear, attributable, and retrievable by the whole team.",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(120,119,198,0.15),transparent_40%)]" />

      <main className="relative mx-auto max-w-6xl px-6 py-16 md:px-8">
        <section className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              Orenth • Decision Infrastructure
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl md:leading-[1.05]">
              Your meeting ended.
              <span className="block text-zinc-400">Nothing was decided.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-300">
              Most teams don’t fail from lack of effort or information.
              <br />
              They fail because decisions are never forced, owned, or recorded.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button className="rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:-translate-y-0.5">
                Join early access
              </button>
              <button className="rounded-2xl border border-zinc-700 px-5 py-3 text-sm text-zinc-300 transition hover:border-zinc-500">
                See how it works
              </button>
            </div>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-5 shadow-2xl shadow-black/30">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
              <div>
                <p className="text-sm text-zinc-500">Live decision feed</p>
                <h3 className="text-lg font-medium text-white">What needs attention now?</h3>
              </div>
              <div className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                Ranked by impact
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {[
                "3 unresolved decisions blocking execution",
                "1 item has no owner assigned",
                "2 decisions overdue for commitment",
                "Meeting cannot close — 4 items incomplete",
              ].map((item) => (
                <div key={item} className="rounded-xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-28 max-w-3xl">
          <h2 className="text-3xl font-semibold text-white">The hidden failure point</h2>
          <p className="mt-6 text-lg leading-8 text-zinc-300">
            Modern teams have tools for everything — CRM, project management, messaging, dashboards.
            <br />
            <br />
            What they don’t have is a system that ensures decisions actually happen.
          </p>
        </section>

        <section className="mt-20">
          <div className="grid gap-4 md:grid-cols-2">
            {patterns.map((p) => (
              <div key={p} className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-5 text-sm text-zinc-300">
                {p}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="text-3xl font-semibold text-white">Decision-making should not be optional.</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-300">
              Orenth introduces a forcing layer that sits at the end of every meeting.
              <br />
              <br />
              Conversations cannot close until commitment is made.
            </p>
          </div>

          <div className="space-y-4">
            {rules.map((r) => (
              <div key={r} className="rounded-2xl border border-zinc-800 bg-zinc-900 px-5 py-5 text-sm text-zinc-300">
                {r}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28">
          <h2 className="text-3xl font-semibold text-white">Initial system capabilities</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {mvp.map((item) => (
              <div key={item.title} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="text-lg font-medium text-white">{item.title}</h3>
                <p className="mt-3 text-sm text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black p-10">
          <h2 className="text-3xl font-semibold text-white">
            Software helps teams store and process work.
            <span className="block text-zinc-400">Orenth ensures they decide.</span>
          </h2>

          <p className="mt-6 max-w-2xl text-lg text-zinc-300">
            This is not another dashboard or task manager.
            <br />
            It is decision infrastructure — a layer that enforces clarity, ownership, and execution.
          </p>
        </section>

        <section className="mt-28">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-white">Before and after the forcing layer</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              The shift is simple: meetings stop behaving like conversations that fade and start behaving like systems that commit.
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-2">
            <div className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
              <div className="inline-flex rounded-full border border-zinc-800 bg-zinc-950 px-3 py-1 text-xs text-zinc-500">
                Before
              </div>
              <h3 className="mt-4 text-xl font-medium text-white">Meetings feel productive.</h3>
              <p className="mt-2 text-sm text-zinc-500">Execution stays ambiguous.</p>
              <div className="mt-5 space-y-3">
                {beforeItems.map((item) => (
                  <div key={item} className="rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-4 text-sm text-zinc-300">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black p-6 shadow-xl shadow-black/20">
              <div className="inline-flex rounded-full border border-emerald-900 bg-emerald-500/10 px-3 py-1 text-xs text-emerald-300">
                After Orenth
              </div>
              <h3 className="mt-4 text-xl font-medium text-white">Commitment becomes visible.</h3>
              <p className="mt-2 text-sm text-zinc-500">Teams leave with clear decisions, ownership, and traceability.</p>
              <div className="mt-5 space-y-3">
                {afterItems.map((item) => (
                  <div key={item} className="rounded-2xl border border-zinc-800 bg-black/70 px-4 py-4 text-sm text-zinc-200">
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="mt-28">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold text-white">A product surface teams can understand instantly</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              Orenth is designed to make one thing obvious: the meeting is not done until the decisions are real.
            </p>
          </div>

          <DecisionMockUI />
        </section>

        <section className="mt-28 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-400">
              Signature workflow
            </div>
            <h2 className="mt-5 text-3xl font-semibold text-white">Blocking close until decisions are made</h2>
            <p className="mt-5 text-lg leading-8 text-zinc-300">
              This is the core mechanic. Instead of trusting that people will remember, follow up, and align later, Orenth makes completion structural.
            </p>
          </div>

          <div className="space-y-4">
            {demoSteps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-zinc-800 bg-zinc-900 p-6">
                <div className="flex items-start gap-4">
                  <div className="rounded-2xl border border-zinc-700 bg-zinc-950 px-3 py-2 text-sm font-medium text-zinc-200">
                    0{index + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-zinc-400">{step.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-28 rounded-3xl border border-zinc-800 bg-white px-8 py-12 text-black">
          <h2 className="text-2xl font-semibold">Get early access</h2>

          <p className="mt-4 max-w-xl text-sm text-zinc-700">
            Orenth is a new layer for how teams operate — forcing decisions, ownership, and retrievable accountability into the places where execution usually breaks.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-sm"
            />
            <button className="rounded-xl bg-black px-6 py-3 text-sm font-medium text-white">
              Join
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
