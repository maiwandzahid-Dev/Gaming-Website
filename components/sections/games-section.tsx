'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Star, 
  Users, 
  Swords, 
  Target, 
  Rocket, 
  Skull,
  ChevronRight
} from 'lucide-react'

const categories = ['All', 'Action', 'RPG', 'Strategy', 'Sports', 'Racing']

const games = [
  {
    id: 1,
    title: 'Cyber Legends',
    category: 'Action',
    rating: 4.9,
    players: '2.5M',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&q=80',
    icon: Swords,
    featured: true,
    tags: ['PvP', 'Esports']
  },
  {
    id: 2,
    title: 'Galaxy Commander',
    category: 'Strategy',
    rating: 4.7,
    players: '1.8M',
    image: 'https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=600&q=80',
    icon: Rocket,
    featured: false,
    tags: ['Multiplayer', 'Sci-Fi']
  },
  {
    id: 3,
    title: 'Shadow Realms',
    category: 'RPG',
    rating: 4.8,
    players: '3.2M',
    image: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&q=80',
    icon: Skull,
    featured: true,
    tags: ['Open World', 'Fantasy']
  },
  {
    id: 4,
    title: 'Precision Strike',
    category: 'Action',
    rating: 4.6,
    players: '1.2M',
    image: 'https://images.unsplash.com/photo-1552820728-8b83bb6b2b0f?w=600&q=80',
    icon: Target,
    featured: false,
    tags: ['FPS', 'Tactical']
  },
  {
    id: 5,
    title: 'Neon Racers',
    category: 'Racing',
    rating: 4.5,
    players: '900K',
    image: 'https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&q=80',
    icon: Rocket,
    featured: false,
    tags: ['Racing', 'Arcade']
  },
  {
    id: 6,
    title: 'Battle Arena',
    category: 'Sports',
    rating: 4.7,
    players: '1.5M',
    image: 'https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=600&q=80',
    icon: Swords,
    featured: true,
    tags: ['Sports', 'Competitive']
  },
]

export function GamesSection() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredGames = activeCategory === 'All' 
    ? games 
    : games.filter(game => game.category === activeCategory)

  return (
    <section id="games" className="py-24 bg-gradient-to-b from-background to-secondary/20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-[var(--font-orbitron)] font-bold mb-4">
            Popular <span className="text-primary">Games</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover our most popular titles played by millions around the world
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? 'bg-primary' : 'glass'}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGames.map((game, index) => (
            <div 
              key={game.id}
              className="group relative overflow-hidden rounded-2xl glass transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
                
                {game.featured && (
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                )}

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button size="lg" className="bg-primary/90 hover:bg-primary neon-border">
                    Play Now
                  </Button>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                      {game.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{game.category}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-primary/10">
                    <game.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {game.tags.map((tag) => (
                    <span 
                      key={tag} 
                      className="text-xs px-2 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                    <span>{game.rating}</span>
                  </div>
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Users className="h-4 w-4" />
                    <span>{game.players} players</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="glass group">
            View All Games
            <ChevronRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}
