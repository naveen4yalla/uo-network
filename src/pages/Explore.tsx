import { useMemo, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { Search, TrendingUp, X } from 'lucide-react';
import { useApp } from '../store/store';
import { users, getUser, CURRENT_USER_ID } from '../data/users';
import { trends, searchTopics } from '../data/misc';
import { PostCard } from '../components/PostCard';
import { Avatar } from '../components/Avatar';
import { VerifiedBadge } from '../components/Badges';
import { FollowButton } from '../components/FollowButton';
import { compact } from '../lib/format';

export function Explore() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const { posts } = useApp();
  const q = params.get('q') ?? '';
  const [input, setInput] = useState(q);

  const query = q.trim().toLowerCase();

  const userResults = useMemo(() => {
    if (!query) return [];
    return users.filter(
      (u) =>
        u.id !== CURRENT_USER_ID &&
        (u.name.toLowerCase().includes(query) ||
          u.handle.toLowerCase().includes(query) ||
          u.bio.toLowerCase().includes(query)),
    );
  }, [query]);

  const postResults = useMemo(() => {
    if (!query) return [];
    return posts.filter(
      (p) =>
        p.text.toLowerCase().includes(query) ||
        (p.tags ?? []).some((t) => t.toLowerCase().includes(query)) ||
        getUser(p.authorId).name.toLowerCase().includes(query),
    );
  }, [query, posts]);

  const submit = (value: string) => {
    setParams(value ? { q: value } : {});
    setInput(value);
  };

  return (
    <>
      <div className="sticky top-0 z-20 border-b border-slate-200 bg-white/80 px-4 py-3 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/80">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input.trim());
          }}
        >
          <div className="flex items-center gap-2 rounded-full border border-transparent bg-slate-100 px-4 py-2.5 focus-within:border-brand-500 focus-within:bg-transparent dark:bg-white/5">
            <Search className="h-4 w-4 text-slate-400" />
            <input
              autoFocus
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Search posts, people, and topics"
              className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
            />
            {input && (
              <button type="button" onClick={() => submit('')} aria-label="Clear">
                <X className="h-4 w-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200" />
              </button>
            )}
          </div>
        </form>
        <div className="mt-3 flex flex-wrap gap-2">
          {searchTopics.map((t) => (
            <button
              key={t}
              onClick={() => submit(t)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                query === t
                  ? 'bg-brand-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10'
              }`}
            >
              #{t}
            </button>
          ))}
        </div>
      </div>

      {!query ? (
        <div>
          <div className="flex items-center gap-2 px-4 pb-1 pt-4">
            <TrendingUp className="h-5 w-5 text-brand-500" />
            <h2 className="text-lg font-extrabold">Trends for you</h2>
          </div>
          {trends.map((t, i) => (
            <button
              key={t.topic}
              onClick={() => submit(t.topic.replace('#', ''))}
              className="hover-surface flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left dark:border-white/5"
            >
              <span className="w-5 pt-0.5 text-sm font-bold text-slate-400">{i + 1}</span>
              <span className="flex-1">
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {t.category}
                </span>
                <span className="block font-bold">{t.topic}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {t.posts}
                </span>
              </span>
            </button>
          ))}
          <div className="px-4 pb-2 pt-5">
            <h2 className="text-lg font-extrabold">People to discover</h2>
          </div>
          {users
            .filter((u) => u.id !== CURRENT_USER_ID)
            .slice(0, 5)
            .map((u) => (
              <div
                key={u.id}
                onClick={() => navigate(`/profile/${u.handle}`)}
                className="hover-surface flex cursor-pointer items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-white/5"
              >
                <Avatar user={u} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <span className="truncate">{u.name}</span>
                    {u.verified && <VerifiedBadge />}
                  </div>
                  <div className="truncate text-sm text-slate-500 dark:text-slate-400">
                    @{u.handle} · {compact(u.followers)} followers
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-sm text-slate-600 dark:text-slate-300">
                    {u.bio}
                  </p>
                </div>
                <FollowButton userId={u.id} />
              </div>
            ))}
        </div>
      ) : (
        <div>
          {userResults.length > 0 && (
            <div>
              <h2 className="px-4 pb-1 pt-4 text-sm font-bold uppercase tracking-wide text-slate-400">
                People
              </h2>
              {userResults.map((u) => (
                <div
                  key={u.id}
                  onClick={() => navigate(`/profile/${u.handle}`)}
                  className="hover-surface flex cursor-pointer items-center gap-3 border-b border-slate-100 px-4 py-3 dark:border-white/5"
                >
                  <Avatar user={u} />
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
          )}

          <h2 className="px-4 pb-1 pt-4 text-sm font-bold uppercase tracking-wide text-slate-400">
            Posts
          </h2>
          {postResults.length === 0 && userResults.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                No results for “{q}”.
              </p>
              <Link to="/" className="mt-2 inline-block text-sm font-semibold text-brand-500">
                Back to Home
              </Link>
            </div>
          ) : (
            postResults.map((p) => <PostCard key={p.id} post={p} />)
          )}
        </div>
      )}
    </>
  );
}
