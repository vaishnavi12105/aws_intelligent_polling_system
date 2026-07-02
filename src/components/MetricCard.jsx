export default function MetricCard({ title, value, icon: Icon, tone = 'blue', helper }) {
  const tones = {
    blue: 'bg-blue-500/15 text-blue-300',
    green: 'bg-green-500/15 text-green-300',
    red: 'bg-red-500/15 text-red-300',
    amber: 'bg-amber-500/15 text-amber-300',
  };

  return (
    <section className="rounded-lg border border-white/10 bg-app-card p-5 shadow-glow">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-bold text-white">{value}</p>
        </div>
        {Icon && (
          <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${tones[tone]}`}>
            <Icon size={22} aria-hidden="true" />
          </div>
        )}
      </div>
      {helper && <p className="mt-3 text-sm text-slate-400">{helper}</p>}
    </section>
  );
}
