import { ArrowRight, BarChart3, Clock3, Cloud, ServerCog } from 'lucide-react';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Scheduled Monitoring', icon: Clock3 },
  { title: 'Response Time Tracking', icon: BarChart3 },
  { title: 'Serverless Architecture', icon: Cloud },
  { title: 'Dashboard Analytics', icon: ServerCog },
];

export default function Home() {
  return (
    <div>
      <section className="mx-auto grid min-h-[calc(100vh-73px)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-blue-300">AWS-ready monitoring MVP</p>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Intelligent Polling & Service Monitoring
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Monitor APIs and websites automatically, collect response snapshots, and understand service health from a single dashboard.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white shadow-glow transition hover:bg-blue-400"
              to="/create"
            >
              Create First Poll <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link
              className="inline-flex items-center justify-center rounded-lg border border-white/10 px-5 py-3 font-semibold text-slate-200 transition hover:border-blue-300/70 hover:bg-white/5"
              to="/dashboard"
            >
              View Dashboard
            </Link>
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-app-card p-5 shadow-glow">
          <div className="rounded-lg border border-blue-400/20 bg-slate-950/60 p-5">
            <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">Current Poll</p>
                <h2 className="mt-1 text-xl font-semibold text-white">weatherapi.com</h2>
              </div>
              <span className="rounded-full border border-green-400/30 bg-green-400/10 px-3 py-1 text-xs font-semibold text-green-300">
                ACTIVE
              </span>
            </div>
            <div className="mt-5 grid gap-3">
              {[
                ['Frequency', 'Every 10 min'],
                ['Duration', '2 hours'],
                ['Last response', '200 OK'],
                ['Response time', '220 ms'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-4 py-3">
                  <span className="text-sm text-slate-400">{label}</span>
                  <span className="font-semibold text-white">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-slate-950/45 px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ title, icon: Icon }) => (
            <div key={title} className="flex items-center gap-3 rounded-lg border border-white/10 bg-app-card p-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                <Icon size={20} aria-hidden="true" />
              </span>
              <span className="font-medium text-slate-100">{title}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
