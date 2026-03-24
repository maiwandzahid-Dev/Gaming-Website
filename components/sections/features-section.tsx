'use client'

import { 
  Gamepad2, 
  Shield, 
  Zap, 
  Globe, 
  Trophy, 
  Headphones,
  Server,
  Sparkles
} from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Ultra-low latency servers ensure smooth gameplay without lag or interruptions.',
    gradient: 'from-cyan-500 to-blue-500'
  },
  {
    icon: Shield,
    title: 'Secure Gaming',
    description: 'Advanced anti-cheat systems and encrypted data protection for fair play.',
    gradient: 'from-emerald-500 to-teal-500'
  },
  {
    icon: Globe,
    title: 'Global Servers',
    description: 'Connect with players worldwide through our distributed server network.',
    gradient: 'from-orange-500 to-amber-500'
  },
  {
    icon: Trophy,
    title: 'Competitive Esports',
    description: 'Join ranked matches and tournaments with real prize pools.',
    gradient: 'from-rose-500 to-pink-500'
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our dedicated support team is always ready to help you succeed.',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    icon: Server,
    title: 'Cloud Saves',
    description: 'Your progress is automatically saved and synced across all devices.',
    gradient: 'from-sky-500 to-indigo-500'
  },
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-24 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium">Why Choose Us</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-[var(--font-orbitron)] font-bold mb-4">
            Built for <span className="text-primary">Gamers</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Experience gaming like never before with our cutting-edge technology and player-first approach
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl glass transition-all duration-500 hover:scale-[1.02] hover:-translate-y-1"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover gradient effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-5`} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="glass rounded-3xl p-8 md:p-12 max-w-4xl mx-auto relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-primary/10 rounded-full blur-2xl" />
            
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <div className="p-4 rounded-2xl bg-primary/10 animate-pulse-glow">
                  <Gamepad2 className="h-10 w-10 text-primary" />
                </div>
              </div>
              <h3 className="text-2xl md:text-3xl font-[var(--font-orbitron)] font-bold mb-4">
                Ready to Level Up?
              </h3>
              <p className="text-muted-foreground max-w-xl mx-auto mb-8">
                Join millions of players and start your gaming journey today. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold transition-all hover:bg-primary/90 neon-border">
                  Create Free Account
                </button>
                <button className="px-8 py-4 rounded-xl glass font-semibold transition-all hover:bg-secondary">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
