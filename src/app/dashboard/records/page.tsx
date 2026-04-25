import { RecordsTable } from '@/components/records/RecordsTable';

export default function RecordsDirectoryPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Records Directory</h1>
        <p className="text-sm text-slate-400">Browse and manage all cryptographically protected data proofs.</p>
      </div>

      <RecordsTable />
    </div>
  );
}
