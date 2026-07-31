import { useState } from 'react';
import { Wallet, LogOut, Copy, Check } from 'lucide-react';
import { useApp } from '../store/store';

export function WalletButton({ full = false }: { full?: boolean }) {
  const { wallet, connectWallet, disconnectWallet } = useApp();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const short = `${wallet.address.slice(0, 6)}…${wallet.address.slice(-4)}`;

  if (!wallet.connected) {
    return (
      <button
        onClick={connectWallet}
        className={`inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-500 to-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-transform hover:scale-[1.02] ${
          full ? 'w-full' : ''
        }`}
      >
        <Wallet className="h-4 w-4" />
        Connect Wallet
      </button>
    );
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-sm font-semibold text-emerald-600 transition-colors hover:bg-emerald-500/20 dark:text-emerald-400 ${
          full ? 'w-full justify-center' : ''
        }`}
      >
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        <span className="font-mono">{wallet.ens}</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#14141f]">
            <p className="text-xs text-slate-500 dark:text-slate-400">Connected as</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-emerald-500">{wallet.ens}</p>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(wallet.address);
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="mt-2 flex w-full items-center justify-between rounded-lg border border-slate-200 px-2.5 py-1.5 font-mono text-xs text-slate-600 transition-colors hover:bg-slate-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-white/5"
            >
              {`${wallet.address.slice(0, 10)}…${wallet.address.slice(-6)}`}
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-500" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
            </button>
            <div className="my-2 border-t border-slate-100 dark:border-white/5" />
            <div className="flex items-center justify-between px-1 text-xs text-slate-500 dark:text-slate-400">
              <span>Demo mode</span>
              <span className="font-mono">{short}</span>
            </div>
            <button
              onClick={() => {
                disconnectWallet();
                setOpen(false);
              }}
              className="mt-2 flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm text-rose-500 transition-colors hover:bg-rose-500/10"
            >
              <LogOut className="h-4 w-4" />
              Disconnect
            </button>
          </div>
        </>
      )}
    </div>
  );
}
