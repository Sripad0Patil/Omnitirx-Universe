'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Maximize, Tv, Sparkles, Send, MessageSquare, ListVideo } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { PageShell } from '@/components/shared/page-shell'
import { series } from '@/lib/data/series'

interface EpisodeItem {
  id: string
  title: string
  seriesTitle: string
  duration: string
  thumbnailColor: string
  synopsis: string
  image: string
}

const STREAMING_EPISODES: EpisodeItem[] = [
  {
    id: 'ep-1',
    title: 'And Then There Were 10',
    seriesTitle: 'Ben 10: Original Series',
    duration: '22:15',
    thumbnailColor: '#00FF66',
    synopsis: 'Ten-year-old Ben Tennyson discovers a mysterious alien watch in a fallen meteor during summer camping with Grandpa Max and cousin Gwen.',
    image: '/images/series/original-series.png',
  },
  {
    id: 'ep-2',
    title: 'Ben 10,000',
    seriesTitle: 'Ben 10: Original Series',
    duration: '22:40',
    thumbnailColor: '#2AF5FF',
    synopsis: 'Ben and Gwen travel twenty years into the future where they encounter an older, battle-hardened Ben 10,000 using the Master Control.',
    image: '/images/series/original-series.png',
  },
  {
    id: 'ep-3',
    title: 'Ben 10 Returns: Part 1',
    seriesTitle: 'Alien Force',
    duration: '23:05',
    thumbnailColor: '#6E4EFF',
    synopsis: 'Five years after putting away the Omnitrix, fifteen-year-old Ben Tennyson must put it back on when Grandpa Max mysteriously disappears.',
    image: '/images/series/alien-force.png',
  },
  {
    id: 'ep-4',
    title: 'Fame',
    seriesTitle: 'Ultimate Alien',
    duration: '22:30',
    thumbnailColor: '#FF6B00',
    synopsis: 'Ben’s secret identity as an alien-transforming hero is revealed to the entire world, turning him into a famous global celebrity.',
    image: '/images/series/ultimate-alien.png',
  },
  {
    id: 'ep-5',
    title: 'The More Things Change: Part 1',
    seriesTitle: 'Omniverse',
    duration: '22:50',
    thumbnailColor: '#00E5FF',
    synopsis: 'Ben gets a brand new Omnitrix and a new rookie Plumber partner named Rook Blonko as they explore the underground alien city of Undertown.',
    image: '/images/series/omniverse.png',
  },
]

export default function WatchTVPage() {
  const [activeEpisode, setActiveEpisode] = useState<EpisodeItem>(STREAMING_EPISODES[0])
  const [isPlaying, setIsPlaying] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [chatMessages, setChatMessages] = useState([
    { id: 1, user: 'TetramandFan', text: 'Four Arms is easily MVP of this episode!' },
    { id: 2, user: 'AzmuthOfficial', text: 'Please handle the Omnitrix with appropriate care.' },
    { id: 3, user: 'BellwoodPlumber', text: 'Classic summer camp nostalgia!' },
  ])
  const [newMessage, setNewMessage] = useState('')

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim()) return
    setChatMessages((prev) => [
      ...prev,
      { id: Date.now(), user: 'You', text: newMessage.trim() },
    ])
    setNewMessage('')
  }

  return (
    <PageShell
      title="Watch TV — Live Canon Channel"
      description="24/7 continuous stream of Ben 10 episodes, animated anthologies, and multiverse documentaries."
    >
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Main Video Player Container */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/15 bg-black shadow-[0_0_80px_rgba(0,255,102,0.2)] flex flex-col justify-between p-6">
            {/* Animated Player Canvas / Visualizer Backdrop */}
            <div
              className="absolute inset-0 transition-all duration-700 opacity-40 flex items-center justify-center"
              style={{
                background: `radial-gradient(circle at 50% 50%, ${activeEpisode.thumbnailColor}44, transparent 75%)`,
              }}
            >
              <div className="size-48 rounded-full border-4 border-dashed animate-[spin_30s_linear_infinite] opacity-30" style={{ borderColor: activeEpisode.thumbnailColor }} />
            </div>

            {/* Top Status Bar */}
            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-red-600/90 px-3 py-1 text-xs font-mono font-bold tracking-widest text-white shadow-lg">
                <span className="size-2 rounded-full bg-white animate-ping" />
                LIVE STREAMING
              </span>

              <span className="font-mono text-xs text-muted-foreground bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                HD 1080P • 60 FPS
              </span>
            </div>

            {/* Center Play Overlay Controls */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying(!isPlaying)}
                className="size-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-[0_0_40px_rgba(0,255,102,0.8)] transition-transform hover:scale-110 active:scale-95"
              >
                {isPlaying ? <Pause className="size-8 fill-current" /> : <Play className="size-8 fill-current ml-1" />}
              </button>

              <p className="font-display text-xl font-bold text-white tracking-wide">{activeEpisode.title}</p>
              <p className="text-xs text-muted-foreground font-mono">{activeEpisode.seriesTitle}</p>
            </div>

            {/* Bottom Control Bar */}
            <div className="relative z-10 flex items-center justify-between bg-black/70 backdrop-blur-md p-3 rounded-2xl border border-white/10 text-xs">
              <div className="flex items-center gap-3">
                <button type="button" onClick={() => setIsPlaying(!isPlaying)} className="hover:text-primary">
                  {isPlaying ? <Pause className="size-4" /> : <Play className="size-4" />}
                </button>
                <button type="button" onClick={() => setIsMuted(!isMuted)} className="hover:text-primary">
                  {isMuted ? <VolumeX className="size-4" /> : <Volume2 className="size-4" />}
                </button>
                <span className="font-mono text-muted-foreground">04:12 / {activeEpisode.duration}</span>
              </div>

              <div className="flex items-center gap-2">
                <button type="button" onClick={() => {
                  if (document.fullscreenElement) {
                    document.exitFullscreen()
                  } else {
                    document.documentElement.requestFullscreen()
                  }
                }} className="hover:text-primary">
                  <Maximize className="size-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Episode Info Card */}
          <div className="rounded-2xl border border-white/10 bg-surface/70 p-6 backdrop-blur-xl">
            <h3 className="font-display text-2xl font-bold text-white mb-2">{activeEpisode.title}</h3>
            <p className="text-sm text-primary font-mono mb-3">{activeEpisode.seriesTitle}</p>
            <p className="text-sm text-muted-foreground leading-relaxed">{activeEpisode.synopsis}</p>
          </div>
        </div>

        {/* Right Queue & Live Chat Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Episode Playlist Queue */}
          <div className="rounded-2xl border border-white/10 bg-surface/80 p-5 backdrop-blur-xl">
            <div className="flex items-center gap-2 font-display text-sm font-semibold text-white mb-4">
              <ListVideo className="size-4 text-primary" />
              <span>Up Next In Queue</span>
            </div>

            <div className="flex flex-col gap-2.5">
              {STREAMING_EPISODES.map((ep) => {
                const isActive = activeEpisode.id === ep.id
                return (
                  <button
                    key={ep.id}
                    type="button"
                    onClick={() => {
                      setActiveEpisode(ep)
                      setIsPlaying(true)
                    }}
                    className={`flex items-start gap-3 rounded-xl p-3 text-left transition-all ${
                      isActive
                        ? 'border border-primary/40 bg-primary/10 text-white shadow-lg'
                        : 'border border-white/5 bg-background/50 hover:border-white/20 text-muted-foreground hover:text-white'
                    }`}
                  >
                    <div
                      className="size-8 rounded-lg shrink-0 flex items-center justify-center font-mono text-xs font-bold"
                      style={{ background: ep.thumbnailColor, color: '#000' }}
                    >
                      {isActive ? '▶' : ep.id.replace('ep-', '')}
                    </div>

                    <div className="flex flex-col overflow-hidden">
                      <span className="font-medium text-xs truncate text-white">{ep.title}</span>
                      <span className="text-[10px] text-muted-foreground truncate">{ep.seriesTitle}</span>
                    </div>

                    <span className="ml-auto font-mono text-[10px] text-muted-foreground shrink-0">{ep.duration}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Live Fan Chat Simulation */}
          <div className="rounded-2xl border border-white/10 bg-surface/80 p-5 backdrop-blur-xl flex flex-col h-[320px]">
            <div className="flex items-center gap-2 font-display text-sm font-semibold text-white mb-3 pb-3 border-b border-white/10">
              <MessageSquare className="size-4 text-primary" />
              <span>Live Fan Chat</span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
              {chatMessages.map((msg) => (
                <div key={msg.id} className="rounded-lg bg-background/60 p-2.5 border border-white/5">
                  <span className="font-mono text-primary font-bold block mb-0.5">{msg.user}</span>
                  <span className="text-white/90">{msg.text}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendMessage} className="mt-3 flex items-center gap-2 pt-2 border-t border-white/10">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                placeholder="Send a transmission..."
                className="h-9 rounded-full bg-background/80 text-xs"
              />
              <Button type="submit" size="icon" className="size-9 rounded-full shrink-0">
                <Send className="size-3.5" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
