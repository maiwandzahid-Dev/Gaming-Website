'use client'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Calendar, ChevronRight, Clock, ArrowRight } from 'lucide-react'

const news = [
  {
    id: 1,
    title: 'Season 5: Rise of the Machines Now Live',
    excerpt: 'The biggest update yet brings new maps, characters, and game modes. Experience the future of competitive gaming.',
    image: 'https://images.unsplash.com/photo-1563207153-f403bf289096?w=800&q=80',
    category: 'Update',
    date: 'Mar 20, 2026',
    readTime: '5 min read',
    featured: true
  },
  {
    id: 2,
    title: 'World Championship 2026 Announced',
    excerpt: 'The biggest esports event of the year with a $10M prize pool. Registration opens April 1st.',
    image: 'https://images.unsplash.com/photo-1542751110-97427bbecf20?w=600&q=80',
    category: 'Esports',
    date: 'Mar 18, 2026',
    readTime: '3 min read',
    featured: false
  },
  {
    id: 3,
    title: 'New Anti-Cheat System Deployed',
    excerpt: 'Our enhanced security measures ensure fair play for all players. Learn about our commitment to competitive integrity.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&q=80',
    category: 'Security',
    date: 'Mar 15, 2026',
    readTime: '4 min read',
    featured: false
  },
  {
    id: 4,
    title: 'Community Spotlight: Top Creators',
    excerpt: 'Meet the talented content creators making waves in our community. Watch their best clips and tutorials.',
    image: 'https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&q=80',
    category: 'Community',
    date: 'Mar 12, 2026',
    readTime: '6 min read',
    featured: false
  },
]

export function NewsSection() {
  const featuredNews = news.find(n => n.featured)
  const otherNews = news.filter(n => !n.featured)

  return (
    <section id="news" className="py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-[var(--font-orbitron)] font-bold mb-4">
              Latest <span className="text-primary">News</span>
            </h2>
            <p className="text-muted-foreground max-w-xl">
              Stay updated with the latest announcements, updates, and community highlights
            </p>
          </div>
          <Button variant="outline" className="glass mt-4 md:mt-0">
            View All News
            <ChevronRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Featured Article */}
          {featuredNews && (
            <div className="group cursor-pointer">
              <div className="relative overflow-hidden rounded-2xl mb-4">
                <img
                  src={featuredNews.image}
                  alt={featuredNews.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                  {featuredNews.category}
                </Badge>
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {featuredNews.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">
                    {featuredNews.excerpt}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {featuredNews.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {featuredNews.readTime}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Other Articles */}
          <div className="space-y-4">
            {otherNews.map((article) => (
              <div 
                key={article.id}
                className="group flex gap-4 p-4 rounded-xl glass cursor-pointer transition-all hover:scale-[1.01]"
              >
                <div className="relative w-32 h-24 flex-shrink-0 overflow-hidden rounded-lg">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Badge variant="outline" className="mb-2 text-xs">
                    {article.category}
                  </Badge>
                  <h4 className="font-semibold text-foreground mb-1 line-clamp-2 group-hover:text-primary transition-colors">
                    {article.title}
                  </h4>
                  <div className="flex items-center gap-3 text-xs text-muted-foreground">
                    <span>{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity self-center" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
