'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Marcus Chen',
    role: 'Professional Esports Player',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    content: 'NexusPlay has completely transformed my gaming career. The low latency servers and competitive environment are unmatched. This is where champions are made.',
    rating: 5
  },
  {
    name: 'Sarah Williams',
    role: 'Content Creator',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    content: 'The community here is incredible. I have built an amazing audience and the streaming integration is seamless. Best platform for gaming content creators.',
    rating: 5
  },
  {
    name: 'David Park',
    role: 'Casual Gamer',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    content: 'Even as a casual player, I feel welcomed here. The matchmaking is fair, and there are always people at my skill level to play with. Highly recommend!',
    rating: 5
  },
  {
    name: 'Emily Rodriguez',
    role: 'Guild Leader',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80',
    content: 'Managing our guild has never been easier. The tools provided help us organize events, track progress, and build a tight-knit community of gamers.',
    rating: 5
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/20 overflow-hidden">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-[var(--font-orbitron)] font-bold mb-4">
            What Players <span className="text-primary">Say</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Join millions of satisfied gamers who have made NexusPlay their home
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="group relative p-6 md:p-8 rounded-2xl glass transition-all duration-300 hover:scale-[1.02]"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote className="h-16 w-16 text-primary" />
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-foreground/90 mb-6 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <Avatar className="h-12 w-12 ring-2 ring-primary/20">
                  <AvatarImage src={testimonial.avatar} alt={testimonial.name} />
                  <AvatarFallback>{testimonial.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-semibold text-foreground">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-muted-foreground mb-6">Trusted by players worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-50">
            {['ESPORTS WEEKLY', 'GAME INSIDER', 'PRO GAMING', 'TECH RADAR', 'GAMER MAG'].map((brand) => (
              <div key={brand} className="text-lg font-[var(--font-orbitron)] font-bold text-muted-foreground">
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
