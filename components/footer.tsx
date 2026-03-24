'use client'

import Link from 'next/link'
import { 
  Gamepad2, 
  Twitter, 
  Youtube, 
  Instagram,
  MessageCircle,
  Mail
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const footerLinks = {
  Games: ['Popular Games', 'New Releases', 'Esports', 'Free to Play'],
  Company: ['About Us', 'Careers', 'Press', 'Partners'],
  Support: ['Help Center', 'Contact Us', 'Bug Report', 'Safety'],
  Legal: ['Terms of Service', 'Privacy Policy', 'Cookie Policy', 'EULA'],
}

export function Footer() {
  return (
    <footer className="bg-secondary/30 border-t border-border">
      {/* Newsletter Section */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-12">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-[var(--font-orbitron)] font-bold mb-2">
                Stay in the <span className="text-primary">Loop</span>
              </h3>
              <p className="text-muted-foreground">
                Get the latest news, updates, and exclusive offers straight to your inbox.
              </p>
            </div>
            <div className="flex w-full lg:w-auto gap-3">
              <Input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full lg:w-80 bg-background"
              />
              <Button className="bg-primary hover:bg-primary/90 shrink-0">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Logo & Social */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Gamepad2 className="h-8 w-8 text-primary" />
              <span className="font-[var(--font-orbitron)] text-xl font-bold">
                NEXUS<span className="text-primary">PLAY</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground mb-6 max-w-xs">
              The ultimate gaming platform for players worldwide. Join millions in the adventure.
            </p>
            <div className="flex gap-3">
              {[
                { icon: Twitter, label: 'Twitter' },
                { icon: Youtube, label: 'YouTube' },
                { icon: Instagram, label: 'Instagram' },
                { icon: MessageCircle, label: 'Discord' },
              ].map((social) => (
                <Button 
                  key={social.label}
                  variant="outline" 
                  size="icon" 
                  className="rounded-full glass hover:text-primary hover:border-primary"
                >
                  <social.icon className="h-4 w-4" />
                  <span className="sr-only">{social.label}</span>
                </Button>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-foreground mb-4">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <Link 
                      href="#" 
                      className="text-sm text-muted-foreground hover:text-primary transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
              2026 NexusPlay. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Terms
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Privacy
              </Link>
              <Link href="#" className="text-sm text-muted-foreground hover:text-primary transition-colors">
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
