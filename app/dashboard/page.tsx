'use client'

import { useEffect, useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Trophy,
  Target,
  Clock,
  TrendingUp,
  Swords,
  Star,
  Medal,
  Flame,
  ChevronRight,
  Play
} from 'lucide-react'

interface UserData {
  name: string
  email: string
  gamertag: string
  avatar?: string
  level: number
  xp: number
}

const recentGames = [
  { name: 'Cyber Legends', played: '2h ago', result: 'Victory', score: '+25 LP' },
  { name: 'Shadow Realms', played: '5h ago', result: 'Victory', score: '+18 LP' },
  { name: 'Precision Strike', played: 'Yesterday', result: 'Defeat', score: '-12 LP' },
]

const achievements = [
  { name: 'First Blood', icon: Swords, description: 'Win your first match', unlocked: true },
  { name: 'Sharpshooter', icon: Target, description: '100 headshots', unlocked: true },
  { name: 'Veteran', icon: Medal, description: 'Play 1000 matches', unlocked: false, progress: 65 },
  { name: 'Legend', icon: Crown, description: 'Reach Diamond rank', unlocked: false, progress: 40 },
]

const friends = [
  { name: 'ShadowQueen', status: 'online', game: 'Cyber Legends' },
  { name: 'ProGamer99', status: 'online', game: 'Shadow Realms' },
  { name: 'NightHawk', status: 'away', game: null },
  { name: 'CyberWolf', status: 'offline', game: null },
]

import { Crown } from 'lucide-react'

export default function DashboardPage() {
  const [user, setUser] = useState<UserData | null>(null)

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
      }
    } catch (error) {
      console.error('Failed to fetch user:', error)
    }
  }

  const xpToNextLevel = 1000
  const currentXp = user?.xp || 250
  const xpProgress = (currentXp / xpToNextLevel) * 100

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl glass p-6 md:p-8">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="relative z-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-[var(--font-orbitron)] font-bold mb-2">
                Welcome back, <span className="text-primary">{user?.gamertag || 'Player'}</span>!
              </h1>
              <p className="text-muted-foreground">
                Ready for your next adventure? Your daily challenges await.
              </p>
            </div>
            <Button size="lg" className="bg-primary hover:bg-primary/90 neon-border shrink-0">
              <Play className="mr-2 h-5 w-5" />
              Quick Play
            </Button>
          </div>

          {/* Level Progress */}
          <div className="mt-6 p-4 rounded-xl bg-secondary/50">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                <span className="font-semibold">Level {user?.level || 1}</span>
              </div>
              <span className="text-sm text-muted-foreground">{currentXp} / {xpToNextLevel} XP</span>
            </div>
            <Progress value={xpProgress} className="h-2" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Wins', value: '247', icon: Trophy, change: '+12 this week' },
          { label: 'Win Rate', value: '68%', icon: Target, change: '+5% this month' },
          { label: 'Play Time', value: '156h', icon: Clock, change: '23h this week' },
          { label: 'Current Streak', value: '7', icon: Flame, change: 'Personal best!' },
        ].map((stat) => (
          <Card key={stat.label} className="glass border-0">
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="p-2 rounded-lg bg-primary/10">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
              </div>
              <p className="text-xs text-primary mt-2 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Games */}
        <Card className="glass border-0 lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Games</CardTitle>
              <CardDescription>Your latest match history</CardDescription>
            </div>
            <Button variant="ghost" size="sm" className="text-primary">
              View All
              <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentGames.map((game, index) => (
                <div 
                  key={index}
                  className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Swords className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">{game.name}</p>
                      <p className="text-sm text-muted-foreground">{game.played}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={game.result === 'Victory' ? 'default' : 'destructive'}>
                      {game.result}
                    </Badge>
                    <p className={`text-sm mt-1 ${game.result === 'Victory' ? 'text-green-500' : 'text-red-500'}`}>
                      {game.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Friends Online */}
        <Card className="glass border-0">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Friends</CardTitle>
              <CardDescription>See who is online</CardDescription>
            </div>
            <Badge variant="secondary">{friends.filter(f => f.status === 'online').length} online</Badge>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {friends.map((friend) => (
                <div 
                  key={friend.name}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarFallback>{friend.name[0]}</AvatarFallback>
                    </Avatar>
                    <span 
                      className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-card ${
                        friend.status === 'online' ? 'bg-green-500' : 
                        friend.status === 'away' ? 'bg-yellow-500' : 'bg-gray-500'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{friend.name}</p>
                    <p className="text-xs text-muted-foreground truncate">
                      {friend.game || (friend.status === 'offline' ? 'Offline' : 'In menu')}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="glass border-0">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Achievements</CardTitle>
            <CardDescription>Track your progress and unlock rewards</CardDescription>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            View All
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div 
                key={achievement.name}
                className={`p-4 rounded-xl transition-all ${
                  achievement.unlocked 
                    ? 'bg-primary/10 border border-primary/20' 
                    : 'bg-secondary/50'
                }`}
              >
                <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-3 ${
                  achievement.unlocked ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                }`}>
                  <achievement.icon className="h-6 w-6" />
                </div>
                <h4 className="font-semibold mb-1">{achievement.name}</h4>
                <p className="text-xs text-muted-foreground mb-2">{achievement.description}</p>
                {!achievement.unlocked && achievement.progress && (
                  <Progress value={achievement.progress} className="h-1.5" />
                )}
                {achievement.unlocked && (
                  <Badge variant="outline" className="text-primary border-primary">
                    Unlocked
                  </Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
