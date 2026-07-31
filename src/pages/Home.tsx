import { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useApp } from '../store/store';
import { PostCard } from '../components/PostCard';
import { Composer } from '../components/Composer';
import { FeedSkeleton } from '../components/Skeletons';
import { WalletButton } from '../components/WalletButton';

type Tab = 'foryou' | 'following';

export function Home() {
  const { posts, following } = useApp();
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<Tab>('foryou');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(t);
  }, []);

  const feed =
    tab === 'following'
      ? posts.filter((p) => following.has(p.authorId) || p.authorId === 'u_me')
      : posts;

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/80">
        <div className="flex items-center justify-between px-4 pt-3">
          <h1 className="text-xl font-extrabold">Home</h1>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1 text-xs font-medium text-brand-500 sm:flex">
              <Sparkles className="h-3.5 w-3.5" /> Live
            </span>
            <div className="md:hidden">
              <WalletButton />
            </div>
          </div>
        </div>
        <div className="mt-2 flex">
          {(['foryou', 'following'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="relative flex-1 py-3.5 text-sm font-semibold transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
            >
              <span className={tab === t ? '' : 'text-slate-500 dark:text-slate-400'}>
                {t === 'foryou' ? 'For you' : 'Following'}
              </span>
              {tab === t && (
                <span className="absolute bottom-0 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-brand-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="hidden border-b border-slate-200 px-4 py-3 dark:border-white/10 sm:block">
        <Composer compact />
      </div>

      {loading ? (
        <FeedSkeleton />
      ) : feed.length === 0 ? (
        <p className="px-4 py-16 text-center text-sm text-slate-500 dark:text-slate-400">
          No posts here yet. Follow a few people to fill your feed.
        </p>
      ) : (
        feed.map((p) => <PostCard key={p.id} post={p} />)
      )}
    </>
  );
}
