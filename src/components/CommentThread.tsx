import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Send } from 'lucide-react';
import type { Post } from '../types';
import { getUser, CURRENT_USER_ID } from '../data/users';
import { useApp } from '../store/store';
import { Avatar } from './Avatar';
import { VerifiedBadge } from './Badges';
import { timeAgo } from '../lib/format';

export function CommentThread({ post }: { post: Post }) {
  const { addComment } = useApp();
  const me = getUser(CURRENT_USER_ID);
  const [text, setText] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    addComment(post.id, trimmed);
    setText('');
  };

  return (
    <div className="border-t border-slate-200 dark:border-white/10">
      <form onSubmit={submit} className="flex items-center gap-3 px-4 py-3">
        <Avatar user={me} size="sm" link={false} />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Post your reply…"
          className="flex-1 bg-transparent text-[15px] outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />
        <button
          type="submit"
          disabled={!text.trim()}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:opacity-40"
        >
          <Send className="h-3.5 w-3.5" />
          Reply
        </button>
      </form>

      <div className="divide-y divide-slate-100 dark:divide-white/5">
        {post.comments.length === 0 && (
          <p className="px-4 py-6 text-center text-sm text-slate-400 dark:text-slate-500">
            No replies yet. Be the first.
          </p>
        )}
        {post.comments.map((c) => {
          const author = getUser(c.authorId);
          return (
            <div key={c.id} className="flex gap-3 px-4 py-3">
              <Avatar user={author} size="sm" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-sm">
                  <Link
                    to={`/profile/${author.handle}`}
                    className="font-semibold hover:underline"
                  >
                    {author.name}
                  </Link>
                  {author.verified && <VerifiedBadge />}
                  <span className="text-slate-500 dark:text-slate-400">
                    @{author.handle} · {timeAgo(c.createdAt)}
                  </span>
                </div>
                <p className="mt-0.5 whitespace-pre-wrap text-[15px] leading-relaxed text-slate-800 dark:text-slate-200">
                  {c.text}
                </p>
                <button className="mt-1.5 inline-flex items-center gap-1 text-xs text-slate-500 transition-colors hover:text-rose-500 dark:text-slate-400">
                  <Heart className="h-3.5 w-3.5" />
                  {c.likes > 0 ? c.likes : ''}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
