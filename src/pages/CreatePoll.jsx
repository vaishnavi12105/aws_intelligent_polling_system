import PollForm from '../components/PollForm.jsx';

export default function CreatePoll() {
  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">New monitor</p>
        <h1 className="mt-3 text-3xl font-bold text-white">Create New Poll</h1>
        <p className="mt-3 max-w-2xl text-slate-400">
          Set the target, schedule, and method. For the MVP this logs locally and keeps the dashboard powered by dummy data.
        </p>
      </div>
      <PollForm />
    </section>
  );
}
