import { StatsCards } from '@/components/dashboard/StatsCards';
import { ActivityChart } from '@/components/dashboard/ActivityChart';
import { TamperAlerts } from '@/components/dashboard/TamperAlerts';
import { RecordCard } from '@/components/records/RecordCard';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

// Note: In a real architecture with complete backend, we would pass
// initial data from server components to client providers here.
// For now, these client components fetch their own data.

export default function DashboardHome() {
  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Platform Overview</h1>
          <p className="text-sm text-slate-400">Monitor your data integrity and network activity.</p>
        </div>
        <div className="flex gap-3">
           <Button asChild variant="outline" className="border-slate-700 bg-slate-900/50">
            <Link href="/dashboard/verify">Verify Data</Link>
          </Button>
          <Button asChild>
            <Link href="/dashboard/register">Register Hash</Link>
          </Button>
        </div>
      </div>

      <StatsCards />

      <div className="grid gap-4 md:grid-cols-7">
        <div className="md:col-span-4 lg:col-span-5">
           <ActivityChart />
        </div>
        <div className="md:col-span-3 lg:col-span-2">
           <TamperAlerts />
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold tracking-tight text-white">Recent Records</h2>
          <Link href="/dashboard/records" className="text-sm text-violet-400 hover:text-violet-300 flex items-center gap-1 group">
            View all <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        
        {/* Placeholder list for recent records. In reality, you'd map over fetched data. */}
        <div className="grid gap-3">
          {/* Real implementation uses data, but we show a skeleton/fallback conceptually */}
           <div className="text-sm text-slate-500 py-4 px-2 border rounded-xl border-dashed border-slate-800 bg-slate-900/20 text-center">
             Records will populate here as they are queried. Navigate to Records to view the full datatable.
           </div>
        </div>
      </div>
    </>
  );
}
