import { ShieldCheck } from 'lucide-react';
import { VerifyForm } from '@/components/hash/VerifyForm';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';

export default function PublicVerifyPage({ params }: { params: { verificationId: string } }) {
  const vId = params.verificationId !== 'null' && params.verificationId !== 'undefined' ? params.verificationId : '';
  
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0f] text-slate-200">
      <header className="flex h-16 items-center border-b border-slate-800 bg-slate-900/50 px-6 backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Chain<span className="text-emerald-400">Proof</span> Verification</span>
        </Link>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-2xl">
          <div className="mb-8 text-center text-slate-400">
            <h1 className="text-3xl font-bold tracking-tight text-white mb-3">Public Data Verification</h1>
            <p>Upload a file or paste content to cryptographically verify its authenticity against the immutable blockchain registry.</p>
          </div>

          <Card className="border-slate-800 bg-slate-900/40">
             <CardContent className="p-6 md:p-8">
               <VerifyForm prefilledRecordId={vId} />
             </CardContent>
          </Card>
        </div>
      </main>

      <footer className="border-t border-slate-800 py-6 text-center text-sm text-slate-500 bg-slate-950">
        <p>Secured by ChainProof Zero-Knowledge Infrastructure.</p>
      </footer>
    </div>
  );
}
