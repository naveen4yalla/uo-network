import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  Repeat2,
  Share,
  MoreHorizontal,
  BarChart3,
} from 'lucide-react';
import type { Post } from '../types';
import { getUser } from '../data/users';
import { useApp } from '../store/store';
import { Avatar } from './Avatar';
import { VerifiedBadge, OnchainBadge } from './Badges';
import { CommentThread } from './CommentThread';
import { timeAgo, compact } from '../lib/format';

function renderText(text: string) {
  const parts = text.split(/(\s+)/);
  return parts.map((part, i) => {
    if (part.startsWith('#') && part.length > 1) {
      return (
        <Link
          key={i}
          to={`/explore?q=${encodeURIComponent(part.slice(1))}`}
          onClick={(e) => e.stopPropagation()}
          className="text-brand-500 hover:underline dark:text-brand-400"
        >
          {part}
        </Link>
      );
    }
    if (part.startsWith('@') && part.length > 1) {
      return (
        <Link
          key={i}
          to={`/profile/${part.slice(1)}`}
          onClick={(e) => e.stopPropagation()}
          className="text-brand-500 hover:underline dark:text-brand-400"
        >
          {part}
        </Link>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export function PostCard({
  post,
  expanded = false,
}: {
  post: Post;
  expanded?: boolean;
}) {
  const { toggleLike, toggleRepost } = useApp();
  const author = getUser(post.authorId);
  const navigate = useNavigate();
  const [showThread, setShowThread] = useState(expanded);

  const goDetail = () => navigate(`/post/${post.id}`);

  return (
    <article className="animate-fade-in border-b border-slate-200 dark:border-white/10">
      <div
        onClick={goDetail}
        className="hover-surface cursor-pointer px-4 py-3.5"
      >
        <div className="flex gap-3">
          <Avatar user={author} />
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 text-[15px]">
              <Link
                to={`/profile/${author.handle}`}
                onClick={(e) => e.stopPropagation()}
                className="truncate font-semibold hover:underline"
              >
                {author.name}
              </Link>
              {author.verified && <VerifiedBadge />}
              <span className="truncate text-slate-500 dark:text-slate-400">
                @{author.handle}
              </span>
              <span className="text-slate-400 dark:text-slate-500">·</span>
              <span className="shrink-0 text-slate-500 dark:text-slate-400">
                {timeAgo(post.createdAt)}
              </span>
              {post.onchain && <OnchainBadge className="ml-1 hidden sm:inline-flex" />}
              <button
                onClick={(e) => e.stopPropagation()}
                className="ml-auto rounded-full p-1.5 text-slate-400 transition-colors hover:bg-brand-500/10 hover:text-brand-500"
                aria-label="More"
              >
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-1 whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800 dark:text-slate-100">
              {renderText(post.text)}
            </p>

            {post.image && (
              <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  className="max-h-[420px] w-full bg-slate-100 object-cover dark:bg-white/5"
                />
              </div>
            )}

            <div className="mt-3 flex max-w-md items-center justify-between text-slate-500 dark:text-slate-400">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowThread((s) => !s);
                }}
                className="group flex items-center gap-1.5 text-[13px] transition-colors hover:text-brand-500"
              >
                <span className="rounded-full p-1.5 transition-colors group-hover:bg-brand-500/10">
                  <MessageCircle className="h-[18px] w-[18px]" />
                </span>
                {post.comments.length > 0 && compact(post.comments.length)}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleRepost(post.id);
                }}
                className={`group flex items-center gap-1.5 text-[13px] transition-colors hover:text-emerald-500 ${
                  post.reposted ? 'text-emerald-500' : ''
                }`}
              >
                <span className="rounded-full p-1.5 transition-colors group-hover:bg-emerald-500/10">
                  <Repeat2 className="h-[18px] w-[18px]" />
                </span>
                {post.reposts > 0 && compact(post.reposts)}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleLike(post.id);
                }}
                className={`group flex items-center gap-1.5 text-[13px] transition-colors hover:text-rose-500 ${
                  post.liked ? 'text-rose-500' : ''
                }`}
              >
                <span className="rounded-full p-1.5 transition-colors group-hover:bg-rose-500/10">
                  <Heart
                    className={`h-[18px] w-[18px] transition-transform ${
                      post.liked ? 'scale-110 fill-rose-500' : ''
                    }`}
                  />
                </span>
                {post.likes > 0 && compact(post.likes)}
              </button>

              <button
                onClick={(e) => e.stopPropagation()}
                className="group hidden items-center gap-1.5 text-[13px] transition-colors hover:text-brand-500 sm:flex"
              >
                <span className="rounded-full p-1.5 transition-colors group-hover:bg-brand-500/10">
                  <BarChart3 className="h-[18px] w-[18px]" />
                </span>
                {compact(post.shares * 37 + post.likes)}
              </button>

              <button
                onClick={(e) => e.stopPropagation()}
                className="group flex items-center gap-1.5 text-[13px] transition-colors hover:text-brand-500"
                aria-label="Share"
              >
                <span className="rounded-full p-1.5 transition-colors group-hover:bg-brand-500/10">
                  <Share className="h-[18px] w-[18px]" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showThread && <CommentThread post={post} />}
    </article>
  );
}
