'use client'

import { 
  MessageCircle, 
  Users, 
  Video, 
  Twitch,
  Youtube,
  Twitter,
  ChevronRight,
  Heart,
  Eye
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const streamers = [
  {
    name: 'CyberNinja',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80',
    game: 'Cyber Legends',
    viewers: '12.4K',
    isLive: true
  },
  {
    name: 'ShadowQueen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    game: 'Shadow Realms',
    viewers: '8.2K',
    isLive: true
  },
  {
    name: 'ProGamer99',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    game: 'Precision Strike',
    viewers: '5.7K',
    isLive: true
  },
  {
    name: 'GalaxyMaster',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&q=80',
    game: 'Galaxy Commander',
    viewers: '3.1K',
    isLive: false
  },
]

const posts = [
  {
    author: 'Alex Storm',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    content: 'Just hit Diamond rank in Cyber Legends! The grind was real but totally worth it. See you in the arena!',
    likes: 234,
    comments: 45,
    time: '2h ago'
  },
  {
    author: 'Maya Chen',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    content: 'Our guild just conquered the Shadow Realms raid boss on Legendary difficulty. 8 hours of teamwork! GG everyone!',
    likes: 567,
    comments: 89,
    time: '4h ago'
  },
  {
    author: 'Jake Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&q=80',
    content: 'New strategy guide for Galaxy Commander is up on my channel. Check it out if you want to dominate the battlefield!',
    likes: 189,
    comments: 32,
    time: '6h ago'
  },
]

export function CommunitySection() {
  return (
    <section id="community" className="py-24 bg-gradient-to-b from-secondary/20 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Users className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Join the Community</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-[var(--font-orbitron)] font-bold mb-4">
            Connect & <span className="text-primary">Compete</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Be part of a thriving community of gamers, streamers, and esports enthusiasts
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Live Streams */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <h3 className="text-xl font-bold">Live Now</h3>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {streamers.map((streamer) => (
                <div 
                  key={streamer.name}
                  className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors cursor-pointer group"
                >
                  <div className="relative">
                    <Avatar className="h-12 w-12 ring-2 ring-primary/50">
                      <AvatarImage src={streamer.avatar} alt={streamer.name} />
                      <AvatarFallback>{streamer.name[0]}</AvatarFallback>
                    </Avatar>
                    {streamer.isLive && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-red-500 border-2 border-card" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {streamer.name}
                    </div>
                    <div className="text-sm text-muted-foreground">{streamer.game}</div>
                  </div>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Eye className="h-4 w-4" />
                    {streamer.viewers}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6 pt-6 border-t border-border">
              <Button variant="outline" size="sm" className="flex-1 glass">
                <Twitch className="h-4 w-4 mr-2" />
                Twitch
              </Button>
              <Button variant="outline" size="sm" className="flex-1 glass">
                <Youtube className="h-4 w-4 mr-2" />
                YouTube
              </Button>
              <Button variant="outline" size="sm" className="flex-1 glass">
                <Twitter className="h-4 w-4 mr-2" />
                Twitter
              </Button>
            </div>
          </div>

          {/* Community Posts */}
          <div className="glass rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-primary" />
                <h3 className="text-xl font-bold">Community Feed</h3>
              </div>
              <Button variant="ghost" size="sm" className="text-primary">
                View All
                <ChevronRight className="ml-1 h-4 w-4" />
              </Button>
            </div>

            <div className="space-y-4">
              {posts.map((post, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src={post.avatar} alt={post.author} />
                      <AvatarFallback>{post.author[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold text-foreground">{post.author}</div>
                      <div className="text-xs text-muted-foreground">{post.time}</div>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{post.content}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <button className="flex items-center gap-1 hover:text-red-500 transition-colors">
                      <Heart className="h-4 w-4" />
                      {post.likes}
                    </button>
                    <button className="flex items-center gap-1 hover:text-primary transition-colors">
                      <MessageCircle className="h-4 w-4" />
                      {post.comments}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Discord Members', value: '2.5M+' },
            { label: 'Daily Active Users', value: '850K+' },
            { label: 'Forum Posts', value: '12M+' },
            { label: 'Tournaments Hosted', value: '15K+' },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-5 text-center">
              <div className="text-2xl md:text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
