import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { LeftNav } from './LeftNav';
import { RightSidebar } from './RightSidebar';
import { MobileTabBar } from './MobileTabBar';
import { ComposeModal } from './ComposeModal';

export function Layout() {
  const [composeOpen, setComposeOpen] = useState(false);
  const { pathname } = useLocation();
  const fullWidth = pathname.startsWith('/messages');

  return (
    <div className="mx-auto flex w-full max-w-[1290px] justify-center gap-0 px-0 sm:px-4">
      <LeftNav onCompose={() => setComposeOpen(true)} />

      <main
        className={`min-h-screen w-full min-w-0 border-slate-200 pb-20 dark:border-white/10 md:border-x md:pb-0 ${
          fullWidth ? 'max-w-none' : 'max-w-[620px]'
        }`}
      >
        <Outlet />
      </main>

      {!fullWidth && <RightSidebar />}

      <MobileTabBar onCompose={() => setComposeOpen(true)} />
      <ComposeModal open={composeOpen} onClose={() => setComposeOpen(false)} />
    </div>
  );
}
