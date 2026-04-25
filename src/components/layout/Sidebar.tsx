// =============================================================================
// ChainProof — Sidebar Component
// Left navigation sidebar for the dashboard
// =============================================================================

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  FileCheck2,
  FilePlus2,
  ShieldAlert,
  Key,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Register Hash', href: '/dashboard/register', icon: FilePlus2 },
  { name: 'Verify Data', href: '/dashboard/verify', icon: FileCheck2 },
  { name: 'Records', href: '/dashboard/records', icon: ShieldAlert }, // Changed icon slightly for variety
  { name: 'Audit Log', href: '/dashboard/audit', icon: Key },
];

export function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname();
  const { user } = useAuthStore();

  return (
    <div className={cn('flex h-full w-64 flex-col border-r border-slate-800 bg-slate-900/50', className)}>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1.5 px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-violet-600/10 text-violet-400'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                )}
              >
                <item.icon
                  className={cn(
                    'mr-3 h-5 w-5 shrink-0 transition-colors',
                    isActive ? 'text-violet-400' : 'text-slate-500 group-hover:text-slate-300'
                  )}
                />
                {item.name}
                {isActive && (
                  <div className="ml-auto h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.8)]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-slate-800">
        <div className="rounded-xl border border-slate-800 bg-slate-900/80 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">Network</p>
          <div className="flex items-center gap-2 text-sm text-slate-300">
            <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
            Sepolia Testnet
          </div>
        </div>
      </div>
    </div>
  );
}
