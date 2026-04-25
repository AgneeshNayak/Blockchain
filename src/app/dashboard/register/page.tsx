import { RegisterForm } from '@/components/hash/RegisterForm';
import { Card, CardContent } from '@/components/ui/card';
import { Lock } from 'lucide-react';

export default function RegisterHashPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">Register Data Proof</h1>
        <p className="text-sm text-slate-400">Generate a cryptographic fingerprint of your data and anchor it to the blockchain.</p>
      </div>

      <Card className="border-slate-800 bg-slate-900/40 relative overflow-hidden">
         {/* Subtle background glow */}
         <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 blur-[100px] pointer-events-none">
          <div className="h-64 w-64 rounded-full bg-violet-600/10" />
        </div>
        <CardContent className="p-6 sm:p-8 relative z-10">
          <div className="mb-8 flex items-center gap-3 rounded-lg border border-indigo-500/20 bg-indigo-500/10 p-4">
            <Lock className="h-5 w-5 text-indigo-400 shrink-0" />
            <p className="text-sm text-indigo-200">
              Your raw data never leaves your device. The cryptographic hash is computed locally before interacting with the network.
            </p>
          </div>
          <RegisterForm />
        </CardContent>
      </Card>
    </div>
  );
}
