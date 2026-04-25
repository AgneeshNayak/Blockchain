import Link from 'next/link';
import { ShieldCheck, Lock, UploadCloud, Activity, ArrowRight, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-hidden bg-[#0a0a0f]">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 blur-[120px]">
          <div className="h-96 w-96 rounded-full bg-violet-600/20" />
        </div>
        <div className="absolute top-1/2 left-0 -translate-x-1/3 -translate-y-1/2 blur-[120px]">
          <div className="h-[30rem] w-[30rem] rounded-full bg-cyan-600/10" />
        </div>
      </div>

      <header className="relative z-10 flex h-20 items-center justify-between px-6 lg:px-12 border-b border-slate-800/50 backdrop-blur-sm">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20">
            <ShieldCheck className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">
            Chain<span className="text-violet-400">Proof</span>
          </span>
        </div>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#features" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">How it Works</a>
          <a href="#developers" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Developers</a>
        </nav>
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors hidden sm:block">
            Sign In
          </Link>
          <Button asChild>
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </header>

      <main className="relative z-10 flex-1">
        {/* Hero Section */}
        <section className="px-6 py-24 sm:py-32 lg:px-8 text-center animate-slide-in-up">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-sm font-medium text-violet-300 backdrop-blur-md">
              <span className="flex h-2 w-2 rounded-full bg-violet-400 animate-pulse mr-2" />
              Now live on Ethereum Sepolia Testnet
            </div>
            
            <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-7xl mb-8">
              Immutable <span className="gradient-text">Data Integrity</span><br />
              Powered by Blockchain
            </h1>
            
            <p className="mx-auto max-w-2xl text-lg text-slate-400 leading-relaxed mb-10">
              Instantly create mathematically verifiable, tamper-proof audit trails for any file, text, or dataset. Prove authenticity without exposing sensitive data.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild size="xl" className="w-full sm:w-auto">
                <Link href="/dashboard">
                  Launch App <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="xl" className="w-full sm:w-auto">
                <Link href="/dashboard/verify">
                  Verify a Record <CheckCircle2 className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            
            {/* Hash Animation Preview */}
            <div className="mt-20 mx-auto max-w-3xl rounded-2xl border border-slate-800 bg-slate-900/50 p-4 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500/80" />
                  <div className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-xs font-mono text-slate-500">Live Registration Preview</span>
              </div>
              <div className="space-y-4 text-left font-mono">
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="text-violet-400">&gt;</span> 
                  <span>Computing SHA-256 hash locally...</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-300 bg-slate-950 p-3 rounded-lg overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-violet-500/5 to-transparent animate-pulse-glow" />
                  <span className="truncate">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="text-emerald-400">&gt;</span> 
                  <span>Generating on-chain transaction...</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="px-6 py-24 sm:py-32 lg:px-8 bg-slate-900/30 border-y border-slate-800/50 relative">
          <div className="mx-auto max-w-7xl">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Enterprise-Grade Security</h2>
              <p className="mt-4 text-lg text-slate-400">Everything you need to guarantee dataset integrity</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: 'Zero-Knowledge Proofs',
                  desc: 'Only cryptographic hashes touch the blockchain. Your raw data never leaves your environment, ensuring complete confidentiality.',
                  icon: Lock,
                  color: 'text-violet-400',
                  bg: 'bg-violet-500/10'
                },
                {
                  title: 'Any Data Type',
                  desc: 'Hash and protect Pdfs, database snapshots, JSON payloads, images, or direct API responses up to 50MB.',
                  icon: UploadCloud,
                  color: 'text-emerald-400',
                  bg: 'bg-emerald-500/10'
                },
                {
                  title: 'Immutable Audit Trail',
                  desc: 'Every registration, revocation, and verification attempt is logged immutably, providing a transparent timeline of integrity.',
                  icon: Activity,
                  color: 'text-cyan-400',
                  bg: 'bg-cyan-500/10'
                }
              ].map((f, i) => (
                <div key={i} className="glass-card p-8 group hover:-translate-y-2 transition-transform duration-300">
                  <div className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${f.bg}`}>
                    <f.icon className={`h-7 w-7 ${f.color}`} />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold text-white">{f.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800 py-12 relative z-10 text-center text-sm text-slate-500 bg-slate-950">
        <div className="flex items-center justify-center gap-2 mb-4">
          <ShieldCheck className="h-5 w-5 text-violet-500" />
          <span className="font-semibold text-slate-300">ChainProof</span>
        </div>
        <p>© 2026 ChainProof Inc. Open source and built for security.</p>
      </footer>
    </div>
  );
}
