'use client'

import Link from 'next/link'
import { Heart, LogIn, Sparkles, User, UserPlus } from 'lucide-react'

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/**
 * Account entry point. Authentication is wired up in the auth phase;
 * until then this exposes the account routes.
 */
export function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Account menu"
        className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none"
      >
        <User className="size-4" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="w-56 glass-strong">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Account</DropdownMenuLabel>
          <DropdownMenuItem render={<Link href="/profile" />}>
            <User />
            Your profile
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/profile#favorites" />}>
            <Heart />
            Saved aliens
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/community" />}>
            <Sparkles />
            Community feed
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/login" />}>
            <LogIn />
            Sign in
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/signup" />}>
            <UserPlus />
            Create account
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
