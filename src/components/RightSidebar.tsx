import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { users, CURRENT_USER_ID } from '../data/users';
import { trends } from '../data/misc';
import { useApp } from '../store/store';
import { Avatar } from './Avatar';
import { VerifiedBadge } from './Badges';
import { FollowButton } from './FollowButton';
import { WalletButton } from './WalletButton';

export function RightSidebar() {
  const navigate = useNavigate();
  const { isFollowing } = useApp();
  const [q, setQ] = useState('');

  const suggestions = users
    .filter((u) => u.id !== CURRENT_USER_ID && !isFollowing(u.id))
    .slice(0, 3);

  return (
    <aside className="sticky top-0 hidden h-screen w-[350px] shrink-0 space-y-4 overflow-y-auto py-3 pl-6 pr-2 no-scrollbar lg:block">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate(`/explore?q=${encodeURIComponent(q)}`);
        }}
        className="sticky top-0 z-10 -mx-1 bg-white/80 px-1 pb-2 pt-1 backdrop-blur dark:bg-[#0b0b12]/80"
      >
        <div className="flex items-center gap-2 rounded-full border border-transparent bg-slate-100 px-4 py-2.5 focus-within:border-brand-500 focus-within:bg-transparent dark:bg-white/5">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search uo·network"
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>
      </form>

      <div className="rounded-2xl border border-brand-500/20 bg-gradient-to-br from-brand-500/10 to-transparent p-4">
        <h3 className="text-base font-bold">Your on-chain identity</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Connect a wallet to attest posts and claim your ENS-style handle. Demo mode — no real
          wallet needed.
        </p>
        <div className="mt-3">
          <WalletButton full />
        </div>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center gap-2 px-4 pb-1 pt-4">
          <TrendingUp className="h-4 w-4 text-brand-500" />
          <h3 className="text-lg font-extrabold">Trending</h3>
        </div>
        {trends.map((t) => (
          <button
            key={t.topic}
            onClick={() => navigate(`/explore?q=${encodeURIComponent(t.topic.replace('#', ''))}`)}
            className="hover-surface flex w-full flex-col items-start px-4 py-2.5 text-left"
          >
            <span className="text-xs text-slate-500 dark:text-slate-400">{t.category}</span>
            <span className="font-semibold">{t.topic}</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">{t.posts}</span>
          </button>
        ))}
      </div>

      <div className="card overflow-hidden">
        <h3 className="px-4 pb-1 pt-4 text-lg font-extrabold">Who to follow</h3>
        {suggestions.map((u) => (
          <div
            key={u.id}
            onClick={() => navigate(`/profile/${u.handle}`)}
            className="hover-surface flex cursor-pointer items-center gap-3 px-4 py-3"
          >
            <Avatar user={u} size="sm" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1 text-sm font-semibold">
                <span className="truncate">{u.name}</span>
                {u.verified && <VerifiedBadge />}
              </div>
              <div className="truncate text-sm text-slate-500 dark:text-slate-400">
                @{u.handle}
              </div>
            </div>
            <FollowButton userId={u.id} />
          </div>
        ))}
      </div>

      <footer className="px-4 pb-8 text-xs leading-relaxed text-slate-400 dark:text-slate-500">
        <p>
          uo·network — a demo social app with a decentralized flavor. Built with React, TypeScript
          & Tailwind. All data is mock and local.
        </p>
        <p className="mt-2">© 2026 uo·network · Terms · Privacy · Docs</p>
      </footer>
    </aside>
  );
}
