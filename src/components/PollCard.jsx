import { Activity, ArrowRight, Clock, Timer } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge.jsx';

export default function PollCard({ poll }) {
  return (
    <article className="rounded-lg border border-white/10 bg-app-card p-5 transition hover:-translate-y-0.5 hover:border-blue-400/45 hover:bg-app-cardSoft">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold text-white">{poll.name}</h3>
            <StatusBadge status={poll.status} />
          </div>
          <p className="mt-2 break-all text-sm text-slate-400">{poll.url}</p>
        </div>
        <Link
          to={`/polls/${poll.id}`}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-400"
        >
          View <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Clock size={16} className="text-blue-300" aria-hidden="true" />
          Every {poll.frequency}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Timer size={16} className="text-amber-300" aria-hidden="true" />
          {poll.responseTime}
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Activity size={16} className="text-green-300" aria-hidden="true" />
          {poll.successRate} success
        </div>
      </div>
    </article>
  );
}
