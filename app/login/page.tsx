'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { KeyRound, Mail, Lock, ShieldCheck, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { OmnitrixMark } from '@/components/shared/omnitrix-mark'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate JWT token issuance & authentication redirect
    setTimeout(() => {
      localStorage.setItem('omnitrix_token', 'mock_jwt_token_12345')
      router.push('/profile')
    }, 600)
  }

  const handleGuestLogin = () => {
    setLoading(true)
    setTimeout(() => {
      localStorage.setItem('omnitrix_token', 'guest_jwt_token_99999')
      router.push('/profile')
    }, 400)
  }

  return (
    <div className="min-h-screen w-full flex items-center justify-center py-20 px-4 relative overflow-hidden bg-[#050505]">
      {/* Background Lab Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0, 255, 102, 0.25), transparent 70%)`,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md rounded-3xl border border-white/15 bg-surface/80 p-8 sm:p-10 backdrop-blur-2xl shadow-[0_0_80px_rgba(0,255,102,0.15)]"
      >
        <div className="flex flex-col items-center text-center gap-3 mb-8">
          <OmnitrixMark className="size-12 text-primary" animated />
          <h1 className="font-display text-2xl font-bold text-white tracking-wide">Command Clearance</h1>
          <p className="text-xs text-muted-foreground">Sign in to access your Codon profile & saved forms</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-mono text-muted-foreground uppercase mb-1">Galvan Network Email</label>
            <div className="relative">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="agent@plumbers.org"
                className="h-11 rounded-xl bg-background/60 pl-10 border-white/10 text-white"
              />
              <Mail className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono text-muted-foreground uppercase mb-1">Passcode</label>
            <div className="relative">
              <Input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="h-11 rounded-xl bg-background/60 pl-10 border-white/10 text-white"
              />
              <Lock className="absolute left-3 top-3.5 size-4 text-muted-foreground" />
            </div>
          </div>

          <Button type="submit" disabled={loading} size="xl" className="w-full rounded-full font-semibold mt-2 shadow-[0_0_20px_rgba(0,255,102,0.4)]">
            <span>{loading ? 'AUTHENTICATING...' : 'SIGN IN'}</span>
            <ArrowRight className="size-4 ml-1" />
          </Button>
        </form>

        <div className="relative my-6 text-center">
          <span className="relative z-10 bg-surface px-3 text-[10px] font-mono text-muted-foreground uppercase">OR GUEST ACCESS</span>
          <div className="absolute inset-0 top-1/2 border-t border-white/10" />
        </div>

        <Button
          onClick={handleGuestLogin}
          disabled={loading}
          variant="outline"
          size="lg"
          className="w-full rounded-full border-white/20 text-white hover:border-primary/50 hover:bg-primary/10"
        >
          <span>Continue as Guest Agent</span>
        </Button>

        <p className="text-center text-xs text-muted-foreground mt-6">
          Don’t have a Plumber clearance?{' '}
          <Link href="/signup" className="text-primary font-semibold hover:underline">
            Register now
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
