import { useMemo, useState } from 'react';
import { Image as ImageIcon, Link2, Sparkles, X } from 'lucide-react';
import { getUser, CURRENT_USER_ID } from '../data/users';
import { useApp } from '../store/store';
import { Avatar } from './Avatar';

const MAX = 280;

const PROMPTS = [
  "What's happening on-chain?",
  'Share something you shipped today…',
  'What are you building this week?',
  'Drop a hot take…',
];

export function Composer({
  autoFocus = false,
  onDone,
  compact = false,
}: {
  autoFocus?: boolean;
  onDone?: () => void;
  compact?: boolean;
}) {
  const { addPost, wallet } = useApp();
  const me = getUser(CURRENT_USER_ID);
  const [text, setText] = useState('');
  const [image, setImage] = useState('');
  const [showImage, setShowImage] = useState(false);
  const [onchain, setOnchain] = useState(false);

  const prompt = useMemo(() => PROMPTS[Math.floor(Math.random() * PROMPTS.length)], []);
  const remaining = MAX - text.length;
  const over = remaining < 0;
  const canPost = text.trim().length > 0 && !over;
  const pct = Math.min(100, (text.length / MAX) * 100);

  const submit = () => {
    if (!canPost) return;
    addPost(text.trim(), image.trim() || undefined, onchain);
    setText('');
    setImage('');
    setShowImage(false);
    setOnchain(false);
    onDone?.();
  };

  return (
    <div className="flex gap-3">
      <Avatar user={me} link={false} />
      <div className="min-w-0 flex-1">
        <textarea
          autoFocus={autoFocus}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={prompt}
          rows={compact ? 2 : 3}
          className="w-full resize-none bg-transparent text-lg outline-none placeholder:text-slate-400 dark:placeholder:text-slate-500"
        />

        {showImage && (
          <div className="mb-2 flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 dark:border-white/10">
            <Link2 className="h-4 w-4 text-slate-400" />
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="Paste image URL…"
              className="flex-1 bg-transparent text-sm outline-none"
            />
            <button
              onClick={() => {
                setShowImage(false);
                setImage('');
              }}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {image && (
          <div className="mb-2 overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10">
            <img src={image} alt="" className="max-h-72 w-full object-cover" />
          </div>
        )}

        <div className="mt-1 flex items-center gap-1 border-t border-slate-100 pt-3 dark:border-white/5">
          <button
            onClick={() => setShowImage((s) => !s)}
            className="rounded-full p-2 text-brand-500 transition-colors hover:bg-brand-500/10"
            aria-label="Add image"
          >
            <ImageIcon className="h-5 w-5" />
          </button>
          <button
            onClick={() => setOnchain((s) => !s)}
            title={wallet.connected ? 'Attest this post on-chain' : 'Connect wallet to attest'}
            className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              onchain
                ? 'bg-emerald-500/15 text-emerald-500 dark:text-emerald-400'
                : 'text-slate-400 hover:bg-brand-500/10 hover:text-brand-500'
            }`}
          >
            <Sparkles className="h-4 w-4" />
            On-chain
          </button>

          <div className="ml-auto flex items-center gap-3">
            {text.length > 0 && (
              <div className="relative h-7 w-7">
                <svg viewBox="0 0 36 36" className="h-7 w-7 -rotate-90">
                  <circle cx="18" cy="18" r="15" fill="none" strokeWidth="3" className="stroke-slate-200 dark:stroke-white/10" />
                  <circle
                    cx="18"
                    cy="18"
                    r="15"
                    fill="none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeDasharray={`${(pct / 100) * 94.2} 94.2`}
                    className={over ? 'stroke-rose-500' : remaining <= 20 ? 'stroke-amber-500' : 'stroke-brand-500'}
                  />
                </svg>
                {remaining <= 20 && (
                  <span
                    className={`absolute inset-0 flex items-center justify-center text-[10px] font-semibold ${
                      over ? 'text-rose-500' : 'text-amber-500'
                    }`}
                  >
                    {remaining}
                  </span>
                )}
              </div>
            )}
            <button
              onClick={submit}
              disabled={!canPost}
              className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Post
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
