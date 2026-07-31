import { NavLink } from 'react-router-dom';
import { Home, Search, Bell, Mail, Feather } from 'lucide-react';

const tabs = [
  { to: '/', icon: Home, end: true, label: 'Home' },
  { to: '/explore', icon: Search, end: false, label: 'Explore' },
  { to: '/notifications', icon: Bell, end: false, label: 'Alerts', badge: true },
  { to: '/messages', icon: Mail, end: false, label: 'DMs', badge: true },
];

export function MobileTabBar({ onCompose }: { onCompose: () => void }) {
  return (
    <>
      <button
        onClick={onCompose}
        className="fixed bottom-20 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-white shadow-lg shadow-brand-600/30 md:hidden"
        aria-label="Compose"
      >
        <Feather className="h-6 w-6" />
      </button>
      <nav className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-slate-200 bg-white/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/90 md:hidden">
        {tabs.map(({ to, icon: Icon, end, label, badge }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `relative flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[10px] font-medium transition-colors ${
                isActive ? 'text-brand-500' : 'text-slate-500 dark:text-slate-400'
              }`
            }
          >
            <span className="relative">
              <Icon className="h-6 w-6" />
              {badge && (
                <span className="absolute -right-1 -top-0.5 h-2 w-2 rounded-full bg-brand-600" />
              )}
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}
