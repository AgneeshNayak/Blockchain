'use client';

import * as React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/primitives';
import { useAuthStore } from '@/store/authStore';

export default function LoginPage() {
  const router = useRouter();
  const { login, isLoading, error, clearError, isAuthenticated } = useAuthStore();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  React.useEffect(() => {
    clearError();
  }, [clearError]);

  React.useEffect(() => {
    if (isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    clearError();

    try {
      await login({ email, password });
      router.push('/dashboard');
    } catch {
      // The store exposes the formatted error message.
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0a0a0f] md:grid md:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-slate-900 p-10 text-white md:flex md:flex-col">
        <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
        <div className="absolute right-0 top-0 translate-x-1/3 -translate-y-12 blur-[120px]">
          <div className="h-96 w-96 rounded-full bg-violet-600/30" />
        </div>

        <Link href="/" className="relative z-20 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 shadow-lg shadow-violet-500/20">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight text-white">
            Chain<span className="text-violet-400">Proof</span>
          </span>
        </Link>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg text-slate-300">
              &ldquo;ChainProof has revolutionized how we guarantee the integrity of our financial
              models, bringing cryptographic certainty to our compliance workflows.&rdquo;
            </p>
            <footer className="text-sm text-slate-500">Sofia R., Head of Compliance</footer>
          </blockquote>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center p-8">
        <div className="w-full max-w-sm space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <h1 className="text-3xl font-semibold tracking-tight text-white">Welcome back</h1>
            <p className="text-sm text-slate-400">Enter your email and password to sign in</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <span className="text-xs font-medium text-slate-500">Forgot password?</span>
              </div>
              <Input
                id="password"
                type="password"
                minLength={8}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>

            {error ? (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </div>
            ) : null}

            <Button type="submit" className="w-full" isLoading={isLoading}>
              Sign In
            </Button>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-slate-800" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-[#0a0a0f] px-2 text-slate-500">Wallet auth</span>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full bg-slate-900"
              disabled
              title="Wallet sign-in is not configured in this local setup."
            >
              Wallet Sign-In Unavailable
            </Button>
          </form>

          <p className="text-center text-sm text-slate-400">
            Don&apos;t have an account?{' '}
            <Link href="/register" className="font-medium text-violet-400 transition-colors hover:text-violet-300">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
