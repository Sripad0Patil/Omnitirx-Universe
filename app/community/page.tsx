'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageSquare, Heart, Trophy, Plus, Send, Flame, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageShell } from '@/components/shared/page-shell'
import { communityPosts as initialPosts } from '@/lib/data/community'
import { CommunityPost } from '@/lib/types'

export default function CommunityPage() {
  const [posts, setPosts] = useState<CommunityPost[]>(initialPosts)
  const [newTitle, setNewTitle] = useState('')
  const [newBody, setNewBody] = useState('')
  const [isPosting, setIsPosting] = useState(false)

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const liked = !p.liked
          return {
            ...p,
            liked,
            likes: liked ? p.likes + 1 : p.likes - 1,
          }
        }
        return p
      })
    )
  }

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newTitle.trim() || !newBody.trim()) return

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      author: 'Galvan_Explorer',
      handle: 'galvan_explorer',
      avatarSeed: 'Omnitrix',
      timeAgo: 'Just now',
      title: newTitle.trim(),
      body: newBody.trim(),
      tags: ['Discussion'],
      likes: 1,
      comments: 0,
      liked: true,
    }

    setPosts([newPost, ...posts])
    setNewTitle('')
    setNewBody('')
    setIsPosting(false)
  }

  return (
    <PageShell
      title="Plumber Command & Fan Community"
      description="Connect with fellow Ben 10 enthusiasts, debate power scaling, post custom Omnitrix art, and climb the leaderboard."
    >
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Discussion Feed */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Post Creator Bar */}
          <div className="rounded-2xl border border-white/10 bg-surface/80 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-lg font-bold text-white">Create Transmission</h3>
              <Button
                onClick={() => setIsPosting(!isPosting)}
                variant="outline"
                size="sm"
                className="rounded-full border-primary/40 text-primary hover:bg-primary/10"
              >
                <Plus className="size-4 mr-1" />
                <span>{isPosting ? 'Cancel' : 'New Post'}</span>
              </Button>
            </div>

            {isPosting && (
              <form onSubmit={handleCreatePost} className="flex flex-col gap-3 pt-2">
                <Input
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Post title (e.g. Alien X weakness theory)..."
                  className="rounded-xl bg-background/70 border-white/10"
                  required
                />
                <textarea
                  value={newBody}
                  onChange={(e) => setNewBody(e.target.value)}
                  placeholder="Share your thoughts with the galaxy..."
                  rows={3}
                  className="rounded-xl bg-background/70 border border-white/10 p-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
                <Button type="submit" size="lg" className="rounded-full font-semibold self-end">
                  <Send className="size-4 mr-2" />
                  <span>Transmit Post</span>
                </Button>
              </form>
            )}
          </div>

          {/* Posts List */}
          <div className="flex flex-col gap-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl transition-all hover:border-white/20"
              >
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                  <div className="flex items-center gap-2">
                    <div className="size-7 rounded-full bg-primary/20 flex items-center justify-center font-mono font-bold text-primary text-xs">
                      {post.author.slice(0, 2)}
                    </div>
                    <span className="font-semibold text-white">@{post.handle}</span>
                  </div>
                  <span>{post.timeAgo}</span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">{post.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{post.body}</p>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-white/5 border border-white/10 px-2.5 py-0.5 font-mono text-[10px]">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleLike(post.id)}
                      className={`inline-flex items-center gap-1.5 transition-colors ${
                        post.liked ? 'text-red-500 font-semibold' : 'hover:text-white'
                      }`}
                    >
                      <Heart className={`size-4 ${post.liked ? 'fill-current' : ''}`} />
                      <span>{post.likes}</span>
                    </button>

                    <button type="button" className="inline-flex items-center gap-1.5 hover:text-white transition-colors">
                      <MessageSquare className="size-4" />
                      <span>{post.comments} Comments</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar: Leaderboard & Stats */}
        <div id="leaderboard" className="lg:col-span-4 flex flex-col gap-6">
          <div className="rounded-3xl border border-white/10 bg-surface/80 p-6 backdrop-blur-xl shadow-2xl">
            <div className="flex items-center gap-2 font-display text-lg font-bold text-white mb-4">
              <Trophy className="size-5 text-amber-400" />
              <span>Top Galaxy Fans</span>
            </div>

            <div className="flex flex-col gap-3">
              {[
                { rank: 1, name: 'Galvan_Scholar', badge: 'First Thinker', points: '14,820 XP' },
                { rank: 2, name: 'KineceleranSpeed', badge: 'Speedster', points: '12,450 XP' },
                { rank: 3, name: 'VilgaxConqueror', badge: 'Warlord', points: '10,900 XP' },
                { rank: 4, name: 'AnoditeGwen', badge: 'Mana Master', points: '9,810 XP' },
                { rank: 5, name: 'KevinLevin11', badge: 'Matter Absorber', points: '8,400 XP' },
              ].map((user) => (
                <div
                  key={user.rank}
                  className="flex items-center justify-between rounded-xl bg-background/50 p-3 border border-white/5"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-primary">#{user.rank}</span>
                    <div>
                      <span className="font-semibold text-sm text-white block">{user.name}</span>
                      <span className="text-[10px] text-muted-foreground font-mono">{user.badge}</span>
                    </div>
                  </div>
                  <span className="font-mono text-xs font-semibold text-primary">{user.points}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
