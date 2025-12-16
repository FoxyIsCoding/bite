"use client"

import { Home, Activity, Settings } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { usePathname } from "next/navigation"

export function Sidebar() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground h-screen flex flex-col p-6 border-r border-sidebar-border">
      <div className="text-2xl font-bold mb-12 px-2">ByteBurp</div>
      <nav className="space-y-2 flex-1">
        <Button
          variant={isActive("/") ? "default" : "ghost"}
          className="w-full justify-start gap-3"
          asChild
        >
          <Link href="/">
            <Home size={20} />
            <span>Dashboard</span>
          </Link>
        </Button>
        <Button
          variant={isActive("/monitoring") ? "default" : "ghost"}
          className="w-full justify-start gap-3"
          asChild
        >
          <Link href="/monitoring">
            <Activity size={20} />
            <span>Monitoring</span>
          </Link>
        </Button>
        <Button
          variant={isActive("/settings") ? "default" : "ghost"}
          className="w-full justify-start gap-3"
          asChild
        >
          <Link href="/settings">
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </Button>
      </nav>
      <div className="text-sm text-muted-foreground px-2">v1.0</div>
    </aside>
  )
}
