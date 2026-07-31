import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Repeat2, UserPlus, MessageCircle, AtSign } from 'lucide-react';
import type { NotificationType } from '../types';
import { notifications } from '../data/misc';
import { getUser } from '../data/users';
import { Avatar } from '../components/Avatar';
import { VerifiedBadge } from '../components/Badges';
import { PageHeader } from '../components/PageHeader';
import { timeAgo } from '../lib/format';

const iconFor: Record<NotificationType, { icon: typeof Heart; color: string }> = {
  like: { icon: Heart, color: 'text-rose-500' },
  repost: { icon: Repeat2, color: 'text-emerald-500' },
  follow: { icon: UserPlus, color: 'text-brand-500' },
  comment: { icon: MessageCircle, color: 'text-sky-500' },
  mention: { icon: AtSign, color: 'text-amber-500' },
};

type Filter = 'all' | 'mentions';

export function Notifications() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<Filter>('all');

  const list =
    filter === 'mentions'
      ? notifications.filter((n) => n.type === 'mention' || n.type === 'comment')
      : notifications;

  return (
    <>
      <PageHeader title="Notifications" />
      <div className="sticky top-[57px] z-10 flex border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/80">
        {(['all', 'mentions'] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="relative flex-1 py-3 text-sm font-semibold capitalize transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
          >
            <span className={filter === f ? '' : 'text-slate-500 dark:text-slate-400'}>{f}</span>
            {filter === f && (
              <span className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-brand-500" />
            )}
          </button>
        ))}
      </div>

      {list.map((n) => {
        const actor = getUser(n.actorId);
        const { icon: Icon, color } = iconFor[n.type];
        return (
          <div
            key={n.id}
            onClick={() => navigate(`/profile/${actor.handle}`)}
            className={`hover-surface flex cursor-pointer gap-3 border-b border-slate-100 px-4 py-3.5 dark:border-white/5 ${
              !n.read ? 'bg-brand-500/[0.04]' : ''
            }`}
          >
            <Icon className={`mt-1 h-6 w-6 shrink-0 ${color} ${n.type === 'like' ? 'fill-rose-500' : ''}`} />
            <div className="min-w-0 flex-1">
              <Avatar user={actor} size="sm" />
              <p className="mt-1.5 text-[15px]">
                <span className="inline-flex items-center gap-1 font-semibold">
                  {actor.name}
                  {actor.verified && <VerifiedBadge />}
                </span>{' '}
                <span className="text-slate-600 dark:text-slate-300">{n.text}</span>{' '}
                <span className="text-slate-400 dark:text-slate-500">· {timeAgo(n.createdAt)}</span>
              </p>
              {n.postText && (
                <p className="mt-1 line-clamp-2 text-[15px] text-slate-500 dark:text-slate-400">
                  {n.postText}
                </p>
              )}
            </div>
            {!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-brand-500" />}
          </div>
        );
      })}
    </>
  );
}
