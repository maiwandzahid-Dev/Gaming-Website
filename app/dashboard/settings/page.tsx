"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Slider } from "@/components/ui/slider"
import { Separator } from "@/components/ui/separator"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { 
  Monitor, 
  Volume2, 
  Bell, 
  Shield, 
  Download,
  Gamepad2,
  Save
} from "lucide-react"
import { toast } from "sonner"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    displayMode: "fullscreen",
    resolution: "1920x1080",
    vsync: true,
    fps: 60,
    masterVolume: 80,
    musicVolume: 60,
    sfxVolume: 100,
    voiceVolume: 80,
    notifications: true,
    soundAlerts: true,
    emailNotifications: false,
    twoFactor: false,
    autoUpdate: true,
    downloadPath: "C:/Games/NexusPlay",
    limitBandwidth: false,
    maxDownloadSpeed: 0,
  })

  const handleSave = () => {
    toast.success("Settings saved successfully!")
  }

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Settings</h1>
        <p className="text-muted-foreground">
          Customize your gaming experience
        </p>
      </div>

      {/* Display Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Monitor className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Display</h2>
        </div>
        <Separator />
        
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="displayMode">Display Mode</Label>
            <Select
              value={settings.displayMode}
              onValueChange={(value) => setSettings({ ...settings, displayMode: value })}
            >
              <SelectTrigger id="displayMode" className="bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="fullscreen">Fullscreen</SelectItem>
                <SelectItem value="windowed">Windowed</SelectItem>
                <SelectItem value="borderless">Borderless Windowed</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="resolution">Resolution</Label>
            <Select
              value={settings.resolution}
              onValueChange={(value) => setSettings({ ...settings, resolution: value })}
            >
              <SelectTrigger id="resolution" className="bg-card">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3840x2160">3840 x 2160 (4K)</SelectItem>
                <SelectItem value="2560x1440">2560 x 1440 (2K)</SelectItem>
                <SelectItem value="1920x1080">1920 x 1080 (Full HD)</SelectItem>
                <SelectItem value="1280x720">1280 x 720 (HD)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>V-Sync</Label>
              <p className="text-sm text-muted-foreground">
                Synchronize frame rate with display
              </p>
            </div>
            <Switch
              checked={settings.vsync}
              onCheckedChange={(checked) => setSettings({ ...settings, vsync: checked })}
            />
          </div>

          <div className="space-y-2">
            <Label>Frame Rate Limit: {settings.fps === 0 ? "Unlimited" : `${settings.fps} FPS`}</Label>
            <Slider
              value={[settings.fps]}
              onValueChange={([value]) => setSettings({ ...settings, fps: value })}
              max={240}
              step={30}
              className="w-full"
            />
          </div>
        </div>
      </section>

      {/* Audio Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Volume2 className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Audio</h2>
        </div>
        <Separator />
        
        <div className="space-y-6">
          <div className="space-y-2">
            <Label>Master Volume: {settings.masterVolume}%</Label>
            <Slider
              value={[settings.masterVolume]}
              onValueChange={([value]) => setSettings({ ...settings, masterVolume: value })}
              max={100}
              className="w-full"
            />
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Music: {settings.musicVolume}%</Label>
              <Slider
                value={[settings.musicVolume]}
                onValueChange={([value]) => setSettings({ ...settings, musicVolume: value })}
                max={100}
              />
            </div>
            <div className="space-y-2">
              <Label>Sound Effects: {settings.sfxVolume}%</Label>
              <Slider
                value={[settings.sfxVolume]}
                onValueChange={([value]) => setSettings({ ...settings, sfxVolume: value })}
                max={100}
              />
            </div>
            <div className="space-y-2">
              <Label>Voice: {settings.voiceVolume}%</Label>
              <Slider
                value={[settings.voiceVolume]}
                onValueChange={([value]) => setSettings({ ...settings, voiceVolume: value })}
                max={100}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Notification Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Bell className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Notifications</h2>
        </div>
        <Separator />
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Push Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive notifications about game updates and events
              </p>
            </div>
            <Switch
              checked={settings.notifications}
              onCheckedChange={(checked) => setSettings({ ...settings, notifications: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Sound Alerts</Label>
              <p className="text-sm text-muted-foreground">
                Play sound when receiving notifications
              </p>
            </div>
            <Switch
              checked={settings.soundAlerts}
              onCheckedChange={(checked) => setSettings({ ...settings, soundAlerts: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Email Notifications</Label>
              <p className="text-sm text-muted-foreground">
                Receive updates via email
              </p>
            </div>
            <Switch
              checked={settings.emailNotifications}
              onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
            />
          </div>
        </div>
      </section>

      {/* Security Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Security</h2>
        </div>
        <Separator />
        
        <div className="flex items-center justify-between">
          <div className="space-y-0.5">
            <Label>Two-Factor Authentication</Label>
            <p className="text-sm text-muted-foreground">
              Add an extra layer of security to your account
            </p>
          </div>
          <Switch
            checked={settings.twoFactor}
            onCheckedChange={(checked) => setSettings({ ...settings, twoFactor: checked })}
          />
        </div>
      </section>

      {/* Download Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Download className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Downloads</h2>
        </div>
        <Separator />
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="downloadPath">Download Location</Label>
            <Input
              id="downloadPath"
              value={settings.downloadPath}
              onChange={(e) => setSettings({ ...settings, downloadPath: e.target.value })}
              className="bg-card"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-Update Games</Label>
              <p className="text-sm text-muted-foreground">
                Automatically download and install game updates
              </p>
            </div>
            <Switch
              checked={settings.autoUpdate}
              onCheckedChange={(checked) => setSettings({ ...settings, autoUpdate: checked })}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Limit Download Bandwidth</Label>
              <p className="text-sm text-muted-foreground">
                Set a maximum download speed
              </p>
            </div>
            <Switch
              checked={settings.limitBandwidth}
              onCheckedChange={(checked) => setSettings({ ...settings, limitBandwidth: checked })}
            />
          </div>
        </div>
      </section>

      {/* Controller Settings */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Gamepad2 className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Controller</h2>
        </div>
        <Separator />
        
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <Gamepad2 className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="font-semibold mb-2">No Controller Connected</h3>
          <p className="text-sm text-muted-foreground">
            Connect a controller to configure button mappings
          </p>
        </div>
      </section>

      <div className="flex justify-end pt-4">
        <Button onClick={handleSave} className="gap-2 bg-primary hover:bg-primary/90">
          <Save className="h-4 w-4" />
          Save Settings
        </Button>
      </div>
    </div>
  )
}
