import { Activity, CircleAlert, Clock, Gauge } from 'lucide-react';
import MetricCard from '../components/MetricCard.jsx';
import PollCard from '../components/PollCard.jsx';
import { polls } from '../data/dummyData.js';

export default function Dashboard() {
  const activeCount = polls.filter((poll) => poll.status === 'ACTIVE').length;
  const failedCount = polls.filter((poll) => poll.status === 'FAILED').length;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Dashboard</p>
          <h1 className="mt-3 text-3xl font-bold text-white">Service Monitoring Overview</h1>
        </div>
        <p className="max-w-xl text-sm leading-6 text-slate-400">
          Dummy data today, AWS Lambda, DynamoDB, SQS, and live results tomorrow.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard title="Total Polls" value={polls.length} icon={Gauge} helper="Created monitors" />
        <MetricCard title="Active" value={activeCount} icon={Activity} tone="green" helper="Healthy schedules" />
        <MetricCard title="Failed" value={failedCount} icon={CircleAlert} tone="red" helper="Need attention" />
        <MetricCard title="Avg Time" value="293 ms" icon={Clock} tone="amber" helper="Across recent checks" />
      </div>

      <div className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 className="text-xl font-semibold text-white">Recent Polls</h2>
          <span className="rounded-full bg-white/5 px-3 py-1 text-sm text-slate-300">{polls.length} total</span>
        </div>
        <div className="grid gap-4">
          {polls.map((poll) => (
            <PollCard key={poll.id} poll={poll} />
          ))}
        </div>
      </div>
    </section>
  );
}
