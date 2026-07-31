import { useMemo, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CalendarDays, MapPin, LinkIcon, Wallet } from 'lucide-react';
import { getUserByHandle, CURRENT_USER_ID } from '../data/users';
import { useApp } from '../store/store';
import { Avatar } from '../components/Avatar';
import { VerifiedBadge, OnchainBadge } from '../components/Badges';
import { FollowButton } from '../components/FollowButton';
import { PostCard } from '../components/PostCard';
import { PageHeader } from '../components/PageHeader';
import { compact } from '../lib/format';

type Tab = 'posts' | 'media' | 'likes';

export function Profile() {
  const { handle = '' } = useParams();
  const user = getUserByHandle(handle);
  const { posts } = useApp();
  const [tab, setTab] = useState<Tab>('posts');

  const userPosts = useMemo(
    () => (user ? posts.filter((p) => p.authorId === user.id) : []),
    [posts, user],
  );
  const mediaPosts = userPosts.filter((p) => p.image);
  const likedPosts = useMemo(() => posts.filter((p) => p.liked).slice(0, 6), [posts]);

  if (!user) {
    return (
      <>
        <PageHeader title="Profile" back />
        <div className="px-4 py-20 text-center">
          <p className="text-lg font-semibold">This account doesn’t exist</p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Try searching for another handle.
          </p>
          <Link to="/explore" className="mt-3 inline-block text-sm font-semibold text-brand-500">
            Go to Explore
          </Link>
        </div>
      </>
    );
  }

  const isMe = user.id === CURRENT_USER_ID;
  const shown = tab === 'posts' ? userPosts : tab === 'media' ? mediaPosts : likedPosts;

  return (
    <>
      <PageHeader
        back
        title={user.name}
        subtitle={`${compact(userPosts.length)} posts`}
      />

      <div className="relative">
        <div className="h-40 w-full bg-gradient-to-br from-brand-500/40 to-brand-800/40 sm:h-52">
          <img src={user.banner} alt="" className="h-full w-full object-cover" loading="lazy" />
        </div>
        <div className="px-4">
          <div className="-mt-12 flex items-end justify-between sm:-mt-16">
            <Avatar user={user} size="xl" link={false} ring />
            <div className="mb-2 flex items-center gap-2">
              {user.onchain && <OnchainBadge />}
              {isMe ? (
                <button className="rounded-full border border-slate-300 px-4 py-1.5 text-sm font-semibold transition-colors hover:bg-slate-50 dark:border-white/20 dark:hover:bg-white/5">
                  Edit profile
                </button>
              ) : (
                <FollowButton userId={user.id} size="md" />
              )}
            </div>
          </div>

          <div className="mt-3">
            <div className="flex items-center gap-1.5">
              <h2 className="text-xl font-extrabold">{user.name}</h2>
              {user.verified && <VerifiedBadge className="h-5 w-5" />}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">@{user.handle}</p>
          </div>

          <p className="mt-3 whitespace-pre-wrap text-[15px] leading-relaxed">{user.bio}</p>

          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-500 dark:text-slate-400">
            {user.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-4 w-4" /> {user.location}
              </span>
            )}
            {user.link && (
              <span className="inline-flex items-center gap-1">
                <LinkIcon className="h-4 w-4" />
                <a href="#" className="text-brand-500 hover:underline">
                  {user.link}
                </a>
              </span>
            )}
            <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-4 w-4" /> Joined {user.joined}
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-xs">
              <Wallet className="h-4 w-4" /> {user.wallet}
            </span>
          </div>

          <div className="mt-3 flex gap-5 text-sm">
            <span>
              <span className="font-bold">{compact(user.following)}</span>{' '}
              <span className="text-slate-500 dark:text-slate-400">Following</span>
            </span>
            <span>
              <span className="font-bold">{compact(user.followers)}</span>{' '}
              <span className="text-slate-500 dark:text-slate-400">Followers</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 flex border-b border-slate-200 dark:border-white/10">
        {(['posts', 'media', 'likes'] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="relative flex-1 py-3.5 text-sm font-semibold capitalize transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.03]"
          >
            <span className={tab === t ? '' : 'text-slate-500 dark:text-slate-400'}>{t}</span>
            {tab === t && (
              <span className="absolute bottom-0 left-1/2 h-1 w-14 -translate-x-1/2 rounded-full bg-brand-500" />
            )}
          </button>
        ))}
      </div>

      {tab === 'media' ? (
        mediaPosts.length ? (
          <div className="grid grid-cols-2 gap-1 p-1 sm:grid-cols-3">
            {mediaPosts.map((p) => (
              <Link
                key={p.id}
                to={`/post/${p.id}`}
                className="aspect-square overflow-hidden rounded-lg bg-slate-100 dark:bg-white/5"
              >
                <img src={p.image} alt="" className="h-full w-full object-cover transition-transform hover:scale-105" />
              </Link>
            ))}
          </div>
        ) : (
          <EmptyTab label="No media yet" />
        )
      ) : shown.length ? (
        shown.map((p) => <PostCard key={p.id} post={p} />)
      ) : (
        <EmptyTab label={tab === 'likes' ? 'No liked posts yet' : 'No posts yet'} />
      )}
    </>
  );
}

function EmptyTab({ label }: { label: string }) {
  return (
    <p className="px-4 py-16 text-center text-sm text-slate-500 dark:text-slate-400">{label}</p>
  );
}
