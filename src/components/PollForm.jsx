import { Send } from 'lucide-react';
import { useState } from 'react';

const initialState = {
  name: '',
  url: '',
  frequency: '5 Minutes',
  duration: '24 Hours',
  method: 'GET',
  description: '',
};

export default function PollForm() {
  const [formData, setFormData] = useState(initialState);
  const [createdPoll, setCreatedPoll] = useState(null);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const payload = { ...formData, createdAt: new Date().toISOString() };
    console.log('Created poll:', payload);
    setCreatedPoll(payload);
    setFormData(initialState);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-white/10 bg-app-card p-6 shadow-glow">
      <div className="grid gap-5">
        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-300">Poll Name</span>
          <input
            className="rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400"
            name="name"
            placeholder="GitHub API"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </label>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-300">Target URL</span>
          <input
            className="rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400"
            name="url"
            placeholder="https://api.example.com"
            required
            type="url"
            value={formData.url}
            onChange={handleChange}
          />
        </label>

        <div className="grid gap-5 md:grid-cols-3">
          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-300">Frequency</span>
            <select
              className="rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
              name="frequency"
              value={formData.frequency}
              onChange={handleChange}
            >
              <option>5 Minutes</option>
              <option>10 Minutes</option>
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option>1 Hour</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-300">Duration</span>
            <select
              className="rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
            >
              <option>2 Hours</option>
              <option>12 Hours</option>
              <option>24 Hours</option>
              <option>7 Days</option>
            </select>
          </label>

          <label className="grid gap-2">
            <span className="text-sm font-medium text-slate-300">Method</span>
            <select
              className="rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition focus:border-blue-400"
              name="method"
              value={formData.method}
              onChange={handleChange}
            >
              <option>GET</option>
              <option>POST</option>
              <option>PUT</option>
              <option>HEAD</option>
            </select>
          </label>
        </div>

        <label className="grid gap-2">
          <span className="text-sm font-medium text-slate-300">Description</span>
          <textarea
            className="min-h-28 rounded-lg border border-white/10 bg-slate-950/60 px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-blue-400"
            name="description"
            placeholder="Short note about what this monitor checks"
            value={formData.description}
            onChange={handleChange}
          />
        </label>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-5 py-3 font-semibold text-white transition hover:bg-blue-400"
          type="submit"
        >
          <Send size={18} aria-hidden="true" />
          Create Poll
        </button>
        {createdPoll && (
          <p className="text-sm text-green-300">
            Created "{createdPoll.name}" locally. Check the browser console for payload.
          </p>
        )}
      </div>
    </form>
  );
}
