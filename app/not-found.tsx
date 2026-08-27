import Link from 'next/link'
import { ShieldAlert, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center container-page py-20 text-center relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `radial-gradient(circle at 50% 50%, rgba(255, 42, 75, 0.3), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex flex-col items-center max-w-lg mx-auto gap-5">
        <div className="size-20 rounded-full border border-red-500/40 bg-red-500/10 flex items-center justify-center text-red-500 shadow-[0_0_50px_rgba(255,42,75,0.4)] animate-pulse">
          <ShieldAlert className="size-10" />
        </div>

        <span className="font-mono text-xs font-bold text-red-400 tracking-widest uppercase">
          ERROR 404 • SIGNAL LOST
        </span>

        <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
          Alien Form Not Found
        </h1>

        <p className="text-sm text-muted-foreground leading-relaxed">
          The requested Codon Stream coordinates could not be located in Galvan Prime central servers. The transformation might have timed out or been erased.
        </p>

        <Button render={<Link href="/" />} size="xl" className="rounded-full px-8 font-semibold shadow-[0_0_30px_rgba(0,255,102,0.4)]">
          <ArrowLeft className="size-5 mr-2" />
          <span>Return to Command Base</span>
        </Button>
      </div>
    </div>
  )
}
