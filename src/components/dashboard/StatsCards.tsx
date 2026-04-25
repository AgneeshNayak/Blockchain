// =============================================================================
// ChainProof — StatsCards Component
// Dashboard summary metrics
// =============================================================================

'use client';

import { useDashboardStats } from '@/hooks/useHashRecord';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/primitives';
import { ShieldCheck, AlertTriangle, Layers, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StatsCards() {
  const { data: stats, isLoading } = useDashboardStats();

  if (isLoading || !stats) {
    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-32 w-full rounded-xl" />
        ))}
      </div>
    );
  }

  const items = [
    {
      title: 'Total Records Protected',
      value: stats.totalRecords.toLocaleString(),
      icon: Layers,
      color: 'text-violet-400',
      bg: 'bg-violet-500/10',
      border: 'border-violet-500/20',
    },
    {
      title: 'Successful Verifications',
      value: stats.successfulVerifications.toLocaleString(),
      icon: ShieldCheck,
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
    },
    {
      title: 'Tamper Attempts Detected',
      value: stats.tamperAttempts.toLocaleString(),
      icon: AlertTriangle,
      color: 'text-red-400',
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
    },
    {
      title: 'Pending Confirmation',
      value: stats.pendingRecords.toLocaleString(),
      icon: Clock,
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {items.map((item, index) => (
        <Card 
          key={item.title} 
          className={cn(
            "relative overflow-hidden transition-all duration-300 hover:-translate-y-1",
            item.border
          )}
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${item.bg} blur-2xl`} />
          <CardContent className="p-6 relative z-10 flex flex-col h-full justify-between">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-slate-400">{item.title}</p>
              <div className={cn("rounded-lg p-2.5", item.bg)}>
                <item.icon className={cn("h-5 w-5", item.color)} />
              </div>
            </div>
            <div className="mt-4">
              <h2 className="text-3xl font-bold tracking-tight text-white">{item.value}</h2>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
