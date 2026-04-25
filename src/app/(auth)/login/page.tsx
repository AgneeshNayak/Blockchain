import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/primitives';

export default function LoginPage() {
  // Simple layout matching design aesthetic, actual functionality linked to components later if needed
  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0f] md:grid md:grid-cols-2">
      {/* Visual side */}
      <div className="relative hidden flex-col bg-slate-900 p-10 text-white md:flex overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/3 blur-[120px]">
          <div className="h-96 w-96 rounded-full bg-violet-600/30" />
        </div>
        
        <Link href="/" className="relative z-20 flex items-center gap-2">
           <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">Chain<span className="text-violet-400">Proof</span></span>
        </Link>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg text-slate-300">
              "ChainProof has revolutionized how we guarantee the integrity of our financial models, bringing cryptographic certainty to our compliance workflows."
            </p>
            <footer className="text-sm text-slate-500">Sofia R., Head of Compliance</footer>
          </blockquote>
        </div>
      </div>

      {/* Form side */}
      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl font-semibold tracking-tight text-white">Welcome back</h1>
            <p className="text-sm text-slate-400">Enter your email and password to sign in</p>
          </div>
          
          <form className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="name@example.com" required />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-xs font-medium text-violet-400 hover:text-violet-300">Forgot password?</Link>
              </div>
              <Input id="password" type="password" required />
            </div>
            
            <Button type="button" className="w-full">
              Sign In
            </Button>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0a0a0f] px-2 text-slate-500">Or continue with</span>
              </div>
            </div>

            <Button type="button" variant="outline" className="w-full bg-slate-900">
              Sign in with Wallet
            </Button>
          </form>

          <p className="text-center text-sm text-slate-400">
            Don't have an account?{' '}
            <Link href="/register" className="font-medium text-violet-400 hover:text-violet-300 transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
