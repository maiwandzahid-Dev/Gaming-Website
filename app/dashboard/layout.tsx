import type { Metadata } from 'next'
import { DashboardSidebar } from '@/components/dashboard/sidebar'
import { DashboardHeader } from '@/components/dashboard/header'

export const metadata: Metadata = {
  title: 'Dashboard | NexusPlay',
  description: 'Your gaming dashboard - track stats, manage profile, and more.',
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar />
      <div className="lg:pl-72">
        <DashboardHeader />
        <main className="p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
