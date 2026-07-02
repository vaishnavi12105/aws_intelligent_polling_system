import { Activity, Github, LayoutDashboard, PlusCircle } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navLinks = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/create', label: 'Create Poll', icon: PlusCircle },
  { to: '/', label: 'About', icon: Activity },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500 text-white">
            <Activity size={22} aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-white">Intelligent Polling</span>
        </NavLink>

        <div className="flex flex-wrap items-center gap-2">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <Icon size={16} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
          <a
            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            href="https://github.com"
            rel="noreferrer"
            target="_blank"
          >
            <Github size={16} aria-hidden="true" />
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
