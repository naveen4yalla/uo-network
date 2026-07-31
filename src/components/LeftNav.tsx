import { NavLink } from 'react-router-dom';
import {
  Home,
  Search,
  Bell,
  Mail,
  User as UserIcon,
  Feather,
  Moon,
  Sun,
  MoreHorizontal,
} from 'lucide-react';
import { getUser, CURRENT_USER_ID } from '../data/users';
import { useApp } from '../store/store';
import { Avatar } from './Avatar';
import { VerifiedBadge } from './Badges';

const nav = [
  { to: '/', label: 'Home', icon: Home, end: true },
  { to: '/explore', label: 'Explore', icon: Search, end: false },
  { to: '/notifications', label: 'Notifications', icon: Bell, end: false, badge: 3 },
  { to: '/messages', label: 'Messages', icon: Mail, end: false, badge: 3 },
];

export function LeftNav({ onCompose }: { onCompose: () => void }) {
  const { theme, toggleTheme } = useApp();
  const me = getUser(CURRENT_USER_ID);

  return (
    <header className="sticky top-0 hidden h-screen shrink-0 flex-col justify-between px-2 py-3 md:flex md:w-[88px] xl:w-[275px] xl:px-3">
      <div>
        <NavLink
          to="/"
          className="mb-2 flex items-center gap-2 px-2 py-2 xl:px-3"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-400 to-brand-700 text-lg font-black text-white">
            uo
          </span>
          <span className="hidden text-xl font-extrabold tracking-tight xl:block">
            uo·network
          </span>
        </NavLink>

        <nav className="space-y-1">
          {nav.map(({ to, label, icon: Icon, end, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `group flex items-center gap-4 rounded-full px-3 py-2.5 text-xl transition-colors hover:bg-slate-100 dark:hover:bg-white/5 ${
                  isActive ? 'font-bold' : 'font-normal'
                }`
              }
            >
              <span className="relative">
                <Icon className="h-6 w-6" />
                {badge ? (
                  <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {badge}
                  </span>
                ) : null}
              </span>
              <span className="hidden xl:block">{label}</span>
            </NavLink>
          ))}
          <NavLink
            to={`/profile/${me.handle}`}
            className={({ isActive }) =>
              `flex items-center gap-4 rounded-full px-3 py-2.5 text-xl transition-colors hover:bg-slate-100 dark:hover:bg-white/5 ${
                isActive ? 'font-bold' : 'font-normal'
              }`
            }
          >
            <UserIcon className="h-6 w-6" />
            <span className="hidden xl:block">Profile</span>
          </NavLink>
          <button
            onClick={toggleTheme}
            className="flex w-full items-center gap-4 rounded-full px-3 py-2.5 text-xl transition-colors hover:bg-slate-100 dark:hover:bg-white/5"
          >
            {theme === 'dark' ? <Sun className="h-6 w-6" /> : <Moon className="h-6 w-6" />}
            <span className="hidden xl:block">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>
        </nav>

        <button
          onClick={onCompose}
          className="mt-4 flex w-12 items-center justify-center gap-2 rounded-full bg-brand-600 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/25 transition-colors hover:bg-brand-500 xl:w-full"
        >
          <Feather className="h-5 w-5 xl:hidden" />
          <span className="hidden xl:block">Compose</span>
        </button>
      </div>

      <NavLink
        to={`/profile/${me.handle}`}
        className="mb-1 flex items-center gap-3 rounded-full p-2 transition-colors hover:bg-slate-100 dark:hover:bg-white/5 xl:p-3"
      >
        <Avatar user={me} size="sm" link={false} />
        <div className="hidden min-w-0 flex-1 xl:block">
          <div className="flex items-center gap-1 text-sm font-semibold">
            <span className="truncate">{me.name}</span>
            {me.verified && <VerifiedBadge />}
          </div>
          <div className="truncate text-sm text-slate-500 dark:text-slate-400">
            @{me.handle}
          </div>
        </div>
        <MoreHorizontal className="hidden h-5 w-5 text-slate-400 xl:block" />
      </NavLink>
    </header>
  );
}
