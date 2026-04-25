import { VerifyForm } from '@/components/hash/VerifyForm';
import { Card, CardContent } from '@/components/ui/card';
import { ShieldCheck } from 'lucide-react';

export default function VerifyDataPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Verify Data Integrity</h1>
        <p className="text-sm text-slate-400">Check if a file or text exactly matches the previously registered proof on the blockchain.</p>
      </div>

      <Card className="border-slate-800 bg-slate-900/40 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 -translate-y-12 -translate-x-1/3 blur-[100px] pointer-events-none">
          <div className="h-64 w-64 rounded-full bg-emerald-600/10" />
        </div>
        <CardContent className="p-6 sm:p-8 relative z-10">
          <div className="mb-8 flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4">
            <ShieldCheck className="h-5 w-5 text-emerald-400 shrink-0" />
            <p className="text-sm text-emerald-200">
              Verification queries the exact state of the smart contract. Any modification to the data will result in a tamper alert.
            </p>
          </div>
          <VerifyForm />
        </CardContent>
      </Card>
    </div>
  );
}
