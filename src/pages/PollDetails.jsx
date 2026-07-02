import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import StatusBadge from '../components/StatusBadge.jsx';
import { checkHistory, polls } from '../data/dummyData.js';

export default function PollDetails() {
  const { pollId } = useParams();
  const poll = polls.find((item) => item.id === Number(pollId)) || polls[0];
  const history = checkHistory.filter((check) => check.pollId === poll.id);

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Link className="inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200" to="/dashboard">
        <ArrowLeft size={16} aria-hidden="true" />
        Back to Dashboard
      </Link>

      <div className="mt-6 rounded-lg border border-white/10 bg-app-card p-6 shadow-glow">
        <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-bold text-white">{poll.name}</h1>
              <StatusBadge status={poll.status} />
            </div>
            <a
              className="mt-3 inline-flex break-all text-sm text-slate-400 hover:text-blue-300"
              href={poll.url}
              rel="noreferrer"
              target="_blank"
            >
              {poll.url}
              <ExternalLink className="ml-2 shrink-0" size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="rounded-lg bg-blue-500/10 px-4 py-3 text-right">
            <p className="text-sm text-slate-400">Success Rate</p>
            <p className="text-2xl font-bold text-white">{poll.successRate}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Target URL', poll.url],
            ['Frequency', poll.frequency],
            ['Duration', poll.duration],
            ['Last Checked', poll.lastChecked],
            ['Response Time', poll.responseTime],
            ['Method', poll.method],
          ].map(([label, value]) => (
            <div key={label} className="rounded-lg border border-white/10 bg-slate-950/45 p-4">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 break-all font-semibold text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 rounded-lg border border-white/10 bg-app-card p-6">
        <h2 className="text-xl font-semibold text-white">Recent Checks</h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-white/10 text-sm text-slate-400">
                <th className="py-3 pr-4 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Response Time</th>
                <th className="py-3 pl-4 font-medium">Result</th>
              </tr>
            </thead>
            <tbody>
              {history.map((check) => (
                <tr key={check.id} className="border-b border-white/5 text-sm last:border-none">
                  <td className="py-4 pr-4 text-slate-300">{check.time}</td>
                  <td className="px-4 py-4 font-semibold text-white">{check.statusCode}</td>
                  <td className="px-4 py-4 text-slate-300">{check.responseTime}</td>
                  <td className="py-4 pl-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        check.result === 'Failed'
                          ? 'bg-red-500/15 text-red-300'
                          : 'bg-green-500/15 text-green-300'
                      }`}
                    >
                      {check.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
