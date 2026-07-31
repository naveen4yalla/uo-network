import { BadgeCheck, Link2 } from 'lucide-react';

export function VerifiedBadge({ className = '' }: { className?: string }) {
  return (
    <BadgeCheck
      className={`h-[15px] w-[15px] shrink-0 text-brand-400 ${className}`}
      aria-label="Verified"
    />
  );
}

export function OnchainBadge({ className = '' }: { className?: string }) {
  return (
    <span
      title="On-chain verified"
      className={`inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-emerald-500 dark:text-emerald-400 ${className}`}
    >
      <Link2 className="h-3 w-3" />
      on-chain
    </span>
  );
}
