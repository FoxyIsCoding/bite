"use client"

import { Sidebar } from "@/components/sidebar"
import { ResourceMonitor } from "@/components/resource-monitor"

export default function Page() {
  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <main className="flex-1 overflow-auto bg-background">
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 text-foreground">System Monitor</h1>
            <p className="text-muted-foreground">Real-time resource monitoring and performance analytics</p>
          </div>
          <ResourceMonitor />
        </div>
      </main>
    </div>
  )
}