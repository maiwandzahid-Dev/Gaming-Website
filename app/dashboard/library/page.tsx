"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { 
  Search, 
  Grid3X3, 
  List, 
  Download, 
  Play, 
  Clock,
  Star,
  Filter
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const games = [
  {
    id: 1,
    title: "Cyber Nexus 2077",
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
    status: "installed",
    lastPlayed: "2 hours ago",
    playtime: "124 hours",
    rating: 4.8,
    size: "72 GB",
    category: "RPG"
  },
  {
    id: 2,
    title: "Stellar Warfare",
    image: "https://images.unsplash.com/photo-1614732414444-096e5f1122d5?w=400&h=300&fit=crop",
    status: "installed",
    lastPlayed: "Yesterday",
    playtime: "89 hours",
    rating: 4.5,
    size: "45 GB",
    category: "Strategy"
  },
  {
    id: 3,
    title: "Shadow Legends",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
    status: "not_installed",
    lastPlayed: "3 days ago",
    playtime: "56 hours",
    rating: 4.7,
    size: "38 GB",
    category: "Action"
  },
  {
    id: 4,
    title: "Racing Evolution",
    image: "https://images.unsplash.com/photo-1493711662062-fa541f7f3d24?w=400&h=300&fit=crop",
    status: "updating",
    lastPlayed: "1 week ago",
    playtime: "32 hours",
    rating: 4.3,
    size: "55 GB",
    category: "Racing"
  },
  {
    id: 5,
    title: "Fantasy Realms",
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
    status: "installed",
    lastPlayed: "5 days ago",
    playtime: "200 hours",
    rating: 4.9,
    size: "85 GB",
    category: "MMORPG"
  },
  {
    id: 6,
    title: "Tactical Ops",
    image: "https://images.unsplash.com/photo-1552820728-8b83bb6b2b0f?w=400&h=300&fit=crop",
    status: "not_installed",
    lastPlayed: "2 weeks ago",
    playtime: "45 hours",
    rating: 4.4,
    size: "28 GB",
    category: "FPS"
  },
]

export default function LibraryPage() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState("all")

  const filteredGames = games.filter(game => {
    const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesFilter = filter === "all" || 
      (filter === "installed" && game.status === "installed") ||
      (filter === "not_installed" && game.status === "not_installed")
    return matchesSearch && matchesFilter
  })

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">My Library</h1>
          <p className="text-muted-foreground">
            {games.length} games in your collection
          </p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("grid")}
            className={viewMode === "grid" ? "bg-primary text-primary-foreground" : ""}
          >
            <Grid3X3 className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="icon"
            onClick={() => setViewMode("list")}
            className={viewMode === "list" ? "bg-primary text-primary-foreground" : ""}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-card border-border"
          />
        </div>
        
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" />
              {filter === "all" ? "All Games" : filter === "installed" ? "Installed" : "Not Installed"}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem onClick={() => setFilter("all")}>
              All Games
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilter("installed")}>
              Installed
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setFilter("not_installed")}>
              Not Installed
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {viewMode === "grid" ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="group relative overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
                
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-semibold text-lg">{game.title}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {game.category}
                    </Badge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Star className="h-3 w-3 fill-primary text-primary" />
                      {game.rating}
                    </div>
                  </div>
                </div>

                <div className="absolute top-3 right-3">
                  {game.status === "installed" && (
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      Installed
                    </Badge>
                  )}
                  {game.status === "updating" && (
                    <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">
                      Updating
                    </Badge>
                  )}
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {game.playtime}
                  </div>
                  <span>{game.size}</span>
                </div>

                <div className="flex gap-2">
                  {game.status === "installed" ? (
                    <Button className="flex-1 gap-2 bg-primary hover:bg-primary/90">
                      <Play className="h-4 w-4" />
                      Play
                    </Button>
                  ) : (
                    <Button variant="outline" className="flex-1 gap-2">
                      <Download className="h-4 w-4" />
                      Install
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="flex items-center gap-4 p-4 rounded-lg border border-border bg-card transition-all duration-200 hover:border-primary/50"
            >
              <div className="relative h-16 w-24 overflow-hidden rounded-lg">
                <Image
                  src={game.image}
                  alt={game.title}
                  fill
                  className="object-cover"
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold truncate">{game.title}</h3>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Badge variant="secondary" className="text-xs">
                    {game.category}
                  </Badge>
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {game.playtime}
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-primary text-primary" />
                    {game.rating}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground hidden sm:block">
                  {game.size}
                </span>
                {game.status === "installed" ? (
                  <Button size="sm" className="gap-2 bg-primary hover:bg-primary/90">
                    <Play className="h-4 w-4" />
                    Play
                  </Button>
                ) : (
                  <Button size="sm" variant="outline" className="gap-2">
                    <Download className="h-4 w-4" />
                    Install
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
