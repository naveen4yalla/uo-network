import { useApp } from '../store/store';

export function FollowButton({
  userId,
  size = 'sm',
}: {
  userId: string;
  size?: 'sm' | 'md';
}) {
  const { isFollowing, toggleFollow } = useApp();
  const following = isFollowing(userId);
  const pad = size === 'md' ? 'px-5 py-2 text-sm' : 'px-4 py-1.5 text-[13px]';

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFollow(userId);
      }}
      className={`${pad} rounded-full font-semibold transition-colors ${
        following
          ? 'border border-slate-300 bg-transparent text-slate-700 hover:border-rose-300 hover:text-rose-500 dark:border-white/20 dark:text-slate-200'
          : 'bg-slate-900 text-white hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200'
      }`}
    >
      {following ? 'Following' : 'Follow'}
    </button>
  );
}
