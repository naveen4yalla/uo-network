import { useMemo, useState } from 'react';
import { ArrowLeft, Send, Mail, Settings2 } from 'lucide-react';
import type { Conversation } from '../types';
import { conversations as seed } from '../data/misc';
import { getUser, CURRENT_USER_ID } from '../data/users';
import { Avatar } from '../components/Avatar';
import { VerifiedBadge, OnchainBadge } from '../components/Badges';
import { timeAgo } from '../lib/format';

export function Messages() {
  const [convos, setConvos] = useState<Conversation[]>(() =>
    seed.map((c) => ({ ...c, messages: [...c.messages] })),
  );
  const [activeId, setActiveId] = useState<string | null>(seed[0]?.id ?? null);
  const [draft, setDraft] = useState('');

  const active = useMemo(() => convos.find((c) => c.id === activeId) ?? null, [convos, activeId]);
  const partner = active ? getUser(active.userId) : null;

  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text || !active) return;
    setConvos((prev) =>
      prev.map((c) =>
        c.id === active.id
          ? {
              ...c,
              messages: [
                ...c.messages,
                { id: `m_${Date.now()}`, fromId: CURRENT_USER_ID, text, createdAt: new Date().toISOString() },
              ],
            }
          : c,
      ),
    );
    setDraft('');
  };

  return (
    <div className="flex h-screen">
      {/* Conversation list */}
      <div
        className={`flex w-full flex-col border-r border-slate-200 dark:border-white/10 md:w-[340px] md:shrink-0 ${
          active ? 'hidden md:flex' : 'flex'
        }`}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/80 px-4 py-3.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/80">
          <h1 className="text-xl font-extrabold">Messages</h1>
          <button className="rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 dark:hover:bg-white/5">
            <Settings2 className="h-5 w-5" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {convos.map((c) => {
            const u = getUser(c.userId);
            const last = c.messages[c.messages.length - 1];
            return (
              <button
                key={c.id}
                onClick={() => setActiveId(c.id)}
                className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-3 text-left transition-colors dark:border-white/5 ${
                  activeId === c.id ? 'bg-brand-500/[0.06]' : 'hover:bg-slate-50 dark:hover:bg-white/[0.03]'
                }`}
              >
                <Avatar user={u} link={false} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="truncate text-sm font-semibold">{u.name}</span>
                    {u.verified && <VerifiedBadge />}
                    <span className="truncate text-sm text-slate-400">@{u.handle}</span>
                    <span className="ml-auto shrink-0 text-xs text-slate-400">
                      {timeAgo(last.createdAt)}
                    </span>
                  </div>
                  <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                    {last.fromId === CURRENT_USER_ID ? 'You: ' : ''}
                    {last.text}
                  </p>
                </div>
                {c.unread > 0 && (
                  <span className="mt-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                    {c.unread}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conversation view */}
      <div className={`flex-1 flex-col ${active ? 'flex' : 'hidden md:flex'}`}>
        {active && partner ? (
          <>
            <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-slate-200 bg-white/80 px-4 py-2.5 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0b12]/80">
              <button
                onClick={() => setActiveId(null)}
                className="rounded-full p-1.5 transition-colors hover:bg-slate-100 dark:hover:bg-white/5 md:hidden"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <Avatar user={partner} size="sm" />
              <div className="min-w-0">
                <div className="flex items-center gap-1 text-sm font-bold">
                  {partner.name}
                  {partner.verified && <VerifiedBadge />}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">@{partner.handle}</div>
              </div>
              {partner.onchain && <OnchainBadge className="ml-auto" />}
            </div>

            <div className="flex flex-1 flex-col justify-end gap-2 overflow-y-auto px-4 py-4">
              {active.messages.map((m) => {
                const mine = m.fromId === CURRENT_USER_ID;
                return (
                  <div key={m.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-2 text-[15px] leading-relaxed ${
                        mine
                          ? 'rounded-br-md bg-brand-600 text-white'
                          : 'rounded-bl-md bg-slate-100 text-slate-800 dark:bg-white/[0.06] dark:text-slate-100'
                      }`}
                    >
                      {m.text}
                      <div
                        className={`mt-0.5 text-[10px] ${
                          mine ? 'text-white/70' : 'text-slate-400'
                        }`}
                      >
                        {timeAgo(m.createdAt)}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <form
              onSubmit={send}
              className="flex items-center gap-2 border-t border-slate-200 px-4 py-3 dark:border-white/10"
            >
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Start a new message"
                className="flex-1 rounded-full bg-slate-100 px-4 py-2.5 text-[15px] outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand-500 dark:bg-white/5"
              />
              <button
                type="submit"
                disabled={!draft.trim()}
                className="grid h-10 w-10 place-items-center rounded-full bg-brand-600 text-white transition-colors hover:bg-brand-500 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="hidden flex-1 flex-col items-center justify-center px-8 text-center md:flex">
            <Mail className="h-12 w-12 text-slate-300 dark:text-white/10" />
            <h2 className="mt-4 text-2xl font-extrabold">Select a message</h2>
            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Choose a conversation from the list, or start a new one. Everything here is mock data
              in demo mode.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
