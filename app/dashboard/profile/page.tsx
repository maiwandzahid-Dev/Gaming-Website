'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Camera, 
  Edit2, 
  Save, 
  Trophy, 
  Star, 
  Clock, 
  Target,
  Loader2,
  Shield,
  Gamepad2
} from 'lucide-react'
import { toast } from 'sonner'

interface UserData {
  name: string
  email: string
  gamertag: string
  avatar?: string
  bio?: string
  level: number
  xp: number
  createdAt: string
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserData | null>(null)
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    gamertag: '',
    bio: ''
  })

  useEffect(() => {
    fetchUser()
  }, [])

  const fetchUser = async () => {
    try {
      const response = await fetch('/api/auth/me')
      if (response.ok) {
        const data = await response.json()
        setUser(data.user)
        setFormData({
          name: data.user.name || '',
          gamertag: data.user.gamertag || '',
          bio: data.user.bio || ''
        })
      }
    } catch (error) {
      console.error('Failed to fetch user:', error)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      const response = await fetch('/api/user/update', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        toast.success('Profile updated successfully!')
        setIsEditing(false)
        fetchUser()
      } else {
        throw new Error('Failed to update')
      }
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setIsSaving(false)
    }
  }

  const stats = [
    { label: 'Level', value: user?.level || 1, icon: Star },
    { label: 'XP', value: user?.xp || 0, icon: Trophy },
    { label: 'Member Since', value: user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A', icon: Clock },
    { label: 'Rank', value: 'Gold III', icon: Shield },
  ]

  return (
    <div className="space-y-6 pb-20 lg:pb-0">
      {/* Profile Header */}
      <Card className="glass border-0 overflow-hidden">
        {/* Banner */}
        <div className="h-32 md:h-48 bg-gradient-to-r from-primary/20 via-primary/10 to-primary/5 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%239C92AC%22%20fill-opacity%3D%220.05%22%3E%3Cpath%20d%3D%22M36%2034v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6%2034v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6%204V0H4v4H0v2h4v4h2V6h4V4H6z%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')] opacity-50" />
        </div>
        
        <CardContent className="relative pb-6">
          {/* Avatar */}
          <div className="absolute -top-16 left-6 md:left-8">
            <div className="relative">
              <Avatar className="h-24 w-24 md:h-32 md:w-32 ring-4 ring-card">
                <AvatarImage src={user?.avatar || ''} />
                <AvatarFallback className="bg-primary text-primary-foreground text-3xl">
                  {user?.name?.[0] || 'U'}
                </AvatarFallback>
              </Avatar>
              <Button 
                size="icon" 
                className="absolute bottom-0 right-0 rounded-full h-8 w-8"
              >
                <Camera className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end pt-2">
            {isEditing ? (
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setIsEditing(false)}>
                  Cancel
                </Button>
                <Button onClick={handleSave} disabled={isSaving}>
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                  ) : (
                    <Save className="h-4 w-4 mr-2" />
                  )}
                  Save
                </Button>
              </div>
            ) : (
              <Button variant="outline" onClick={() => setIsEditing(true)}>
                <Edit2 className="h-4 w-4 mr-2" />
                Edit Profile
              </Button>
            )}
          </div>

          {/* Info */}
          <div className="mt-8 md:mt-4 md:ml-36">
            {isEditing ? (
              <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label>Display Name</Label>
                  <Input 
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Gamertag</Label>
                  <Input 
                    value={formData.gamertag}
                    onChange={(e) => setFormData(prev => ({ ...prev, gamertag: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Bio</Label>
                  <Textarea 
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder="Tell us about yourself..."
                    rows={3}
                  />
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-2xl md:text-3xl font-bold">{user?.name || 'Player'}</h1>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    <Gamepad2 className="h-3 w-3 mr-1" />
                    Pro Player
                  </Badge>
                </div>
                <p className="text-lg text-primary font-medium mb-2">@{user?.gamertag || 'gamertag'}</p>
                <p className="text-muted-foreground max-w-xl">
                  {user?.bio || 'No bio yet. Click edit to add one!'}
                </p>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="glass border-0">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="p-3 rounded-xl bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Tabs */}
      <Tabs defaultValue="games" className="space-y-6">
        <TabsList className="glass">
          <TabsTrigger value="games">Favorite Games</TabsTrigger>
          <TabsTrigger value="achievements">Achievements</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="games">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle>Favorite Games</CardTitle>
              <CardDescription>Games you play the most</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Cyber Legends', hours: 156, rank: 'Diamond' },
                  { name: 'Shadow Realms', hours: 89, rank: 'Platinum' },
                  { name: 'Precision Strike', hours: 45, rank: 'Gold' },
                ].map((game) => (
                  <div key={game.name} className="p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Gamepad2 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">{game.name}</p>
                        <p className="text-sm text-muted-foreground">{game.hours}h played</p>
                      </div>
                    </div>
                    <Badge variant="outline">{game.rank}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle>Achievements</CardTitle>
              <CardDescription>Your unlocked achievements</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: 'First Win', description: 'Win your first match', icon: Trophy },
                  { name: 'Sharpshooter', description: '100 headshots', icon: Target },
                  { name: 'Night Owl', description: 'Play at midnight', icon: Clock },
                  { name: 'Social Butterfly', description: '50 friends', icon: Star },
                ].map((achievement) => (
                  <div key={achievement.name} className="p-4 rounded-xl bg-primary/10 border border-primary/20">
                    <div className="w-10 h-10 rounded-lg bg-primary text-primary-foreground flex items-center justify-center mb-3">
                      <achievement.icon className="h-5 w-5" />
                    </div>
                    <h4 className="font-semibold mb-1">{achievement.name}</h4>
                    <p className="text-xs text-muted-foreground">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="glass border-0">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your recent gaming sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'Won a match in Cyber Legends', time: '2 hours ago' },
                  { action: 'Reached Diamond rank', time: '5 hours ago' },
                  { action: 'Unlocked Sharpshooter achievement', time: 'Yesterday' },
                  { action: 'Added ProGamer99 as friend', time: '2 days ago' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 rounded-xl bg-secondary/50">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <div className="flex-1">
                      <p className="font-medium">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
