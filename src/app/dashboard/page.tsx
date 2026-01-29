import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dashboard | Alfajores",
  description: "Default overview dashboard for the Alfajores app.",
};

export default function DashboardPage() {
  const stats = [
    { label: "Total Users", value: "1,248" },
    { label: "Active Sessions", value: "87" },
    { label: "Conversion Rate", value: "4.2%" },
    { label: "Revenue (MTD)", value: "$18.4K" },
  ];

  const recentActivity = [
    { id: 1, title: "New user sign‑up", time: "2 min ago" },
    { id: 2, title: "Payment processed", time: "12 min ago" },
    { id: 3, title: "Plan upgraded", time: "34 min ago" },
    { id: 4, title: "Support ticket closed", time: "1 hr ago" },
  ];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Dashboard
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-400">
              A quick overview of what&apos;s happening in your app today.
            </p>
          </div>
          <div className="flex gap-3">
            <button className="rounded-lg bg-slate-800 px-4 py-2 text-sm font-medium text-slate-100 ring-1 ring-slate-700 transition hover:bg-slate-700">
              Refresh
            </button>
            <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-blue-500">
              New report
            </button>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 shadow-sm"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                {stat.label}
              </p>
              <p className="mt-3 text-2xl font-semibold">{stat.value}</p>
            </div>
          ))}
        </section>

        <section className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-slate-100">
                Performance
              </h2>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-400">
                Stable
              </span>
            </div>
            <p className="text-xs text-slate-400">
              This is a placeholder area where you can plug in charts,
              analytics, or any other high-level metrics relevant to your
              product.
            </p>
            <div className="mt-4 h-40 rounded-lg border border-dashed border-slate-800 bg-slate-950/40" />
          </div>

          <div className="space-y-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-100">
              Recent activity
            </h2>
            <ul className="space-y-3 text-sm">
              {recentActivity.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between rounded-lg bg-slate-950/60 px-3 py-2"
                >
                  <span className="text-slate-200">{item.title}</span>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}

