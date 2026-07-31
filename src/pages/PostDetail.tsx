import { useParams, Link } from 'react-router-dom';
import { Heart, MessageCircle, Repeat2, Share } from 'lucide-react';
import { useApp } from '../store/store';
import { getUser } from '../data/users';
import { Avatar } from '../components/Avatar';
import { VerifiedBadge, OnchainBadge } from '../components/Badges';
import { CommentThread } from '../components/CommentThread';
import { PageHeader } from '../components/PageHeader';
import { compact, fullDate } from '../lib/format';

export function PostDetail() {
  const { id = '' } = useParams();
  const { getPost, toggleLike, toggleRepost } = useApp();
  const post = getPost(id);

  if (!post) {
    return (
      <>
        <PageHeader title="Post" back />
        <div className="px-4 py-20 text-center">
          <p className="text-lg font-semibold">Post not found</p>
          <Link to="/" className="mt-2 inline-block text-sm font-semibold text-brand-500">
            Back to Home
          </Link>
        </div>
      </>
    );
  }

  const author = getUser(post.authorId);
  const stats = [
    { label: 'Reposts', value: post.reposts },
    { label: 'Replies', value: post.comments.length },
    { label: 'Likes', value: post.likes },
    { label: 'Views', value: post.shares * 37 + post.likes },
  ];

  return (
    <>
      <PageHeader title="Post" back />

      <div className="px-4 pt-3">
        <div className="flex items-center gap-3">
          <Avatar user={author} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <Link to={`/profile/${author.handle}`} className="font-bold hover:underline">
                {author.name}
              </Link>
              {author.verified && <VerifiedBadge />}
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400">@{author.handle}</p>
          </div>
          {post.onchain && <OnchainBadge />}
        </div>

        <p className="mt-3 whitespace-pre-wrap text-xl leading-relaxed text-slate-900 dark:text-slate-50">
          {post.text}
        </p>

        {post.image && (
          <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <img src={post.image} alt="" className="w-full object-cover" />
          </div>
        )}

        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          {fullDate(post.createdAt)}
        </p>
      </div>

      <div className="mt-3 flex gap-5 border-y border-slate-200 px-4 py-3 text-sm dark:border-white/10">
        {stats.map((s) => (
          <span key={s.label}>
            <span className="font-bold">{compact(s.value)}</span>{' '}
            <span className="text-slate-500 dark:text-slate-400">{s.label}</span>
          </span>
        ))}
      </div>

      <div className="flex items-center justify-around border-b border-slate-200 px-4 py-1.5 text-slate-500 dark:border-white/10 dark:text-slate-400">
        <button className="group flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-brand-500/10 hover:text-brand-500">
          <MessageCircle className="h-5 w-5" />
        </button>
        <button
          onClick={() => toggleRepost(post.id)}
          className={`group flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-emerald-500/10 hover:text-emerald-500 ${
            post.reposted ? 'text-emerald-500' : ''
          }`}
        >
          <Repeat2 className="h-5 w-5" />
        </button>
        <button
          onClick={() => toggleLike(post.id)}
          className={`group flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-rose-500/10 hover:text-rose-500 ${
            post.liked ? 'text-rose-500' : ''
          }`}
        >
          <Heart className={`h-5 w-5 ${post.liked ? 'fill-rose-500' : ''}`} />
        </button>
        <button className="group flex items-center gap-2 rounded-full p-2.5 transition-colors hover:bg-brand-500/10 hover:text-brand-500">
          <Share className="h-5 w-5" />
        </button>
      </div>

      <CommentThread post={post} />
    </>
  );
}
