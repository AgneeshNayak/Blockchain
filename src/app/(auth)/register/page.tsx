import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/primitives';

export default function RegisterPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0f] md:grid md:grid-cols-2">
       {/* Visual side */}
       <div className="relative hidden flex-col bg-slate-900 p-10 text-white md:flex overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        <div className="absolute bottom-0 left-0 translate-y-1/3 -translate-x-1/3 blur-[120px]">
          <div className="h-96 w-96 rounded-full bg-cyan-600/20" />
        </div>
        
        <Link href="/" className="relative z-20 flex items-center gap-2">
           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Chain<span className="text-violet-400">Proof</span></span>
        </Link>
        <div className="relative z-20 mt-auto">
          <h2 className="text-2xl font-semibold mb-4">Start securing your data today.</h2>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-center gap-3">
              <span className="bg-emerald-500/20 text-emerald-400 rounded-full h-5 w-5 flex items-center justify-center text-xs">✓</span>
              Immutable cryptographic proofs
            </li>
            <li className="flex items-center gap-3">
              <span className="bg-emerald-500/20 text-emerald-400 rounded-full h-5 w-5 flex items-center justify-center text-xs">✓</span>
              Zero-knowledge architecture
            </li>
            <li className="flex items-center gap-3">
              <span className="bg-emerald-500/20 text-emerald-400 rounded-full h-5 w-5 flex items-center justify-center text-xs">✓</span>
              Full audit trails
            </li>
          </ul>
        </div>
      </div>

       {/* Form side */}
       <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl font-semibold tracking-tight text-white">Create an account</h1>
            <p className="text-sm text-slate-400">Enter your details below to create your account</p>
          </div>
          
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input id="name" placeholder="John Doe" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
            
            <Button type="button" className="w-full">
              Sign Up
            </Button>
            
            <p className="px-8 text-center text-xs text-slate-500">
              By clicking sign up, you agree to our <Link href="#" className="underline hover:text-slate-300">Terms of Service</Link> and <Link href="#" className="underline hover:text-slate-300">Privacy Policy</Link>.
            </p>
          </form>

          <p className="text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link href="/login" className="font-medium text-violet-400 hover:text-violet-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
