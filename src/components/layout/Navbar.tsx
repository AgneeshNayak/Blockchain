// =============================================================================
// ChainProof — Navbar Component
// Top navigation bar for the dashboard
// =============================================================================

'use client';

import Link from 'next/link';
import { useAuthStore } from '@/store/authStore';
import { WalletConnect } from '@/components/wallet/WalletConnect';
import { Button } from '@/components/ui/button';
import { ShieldCheck, LogOut, Menu } from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';

export function Navbar({ onMenuClick }: { onMenuClick?: () => void }) {
  const { user, logout } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800 bg-slate-900/80 backdrop-blur-xl">
      <div className="flex h-16 items-center px-4 md:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={onMenuClick}
            className="md:hidden p-2 text-slate-400 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
          
          <Link href="/dashboard" className="flex items-center gap-2 transition-opacity hover:opacity-80">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20">
              <ShieldCheck className="h-5 w-5 text-white" />
            </div>
            <span className="hidden font-bold tracking-tight text-white sm:inline-block">
              Chain<span className="text-violet-400">Proof</span>
            </span>
          </Link>
        </div>

        <div className="flex flex-1 items-center justify-end gap-4">
          <WalletConnect />
          
          <div className="hidden h-6 w-px bg-slate-800 md:block" />

          {user && (
            <div className="flex items-center gap-4 cursor-default">
              <div className="hidden flex-col items-end md:flex">
                <span className="text-sm font-medium text-slate-200">{user.name}</span>
                <span className="text-xs text-slate-500">{user.role}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleLogout}
                title="Log out"
              >
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
