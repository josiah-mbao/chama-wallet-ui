'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import {
  PiggyBank,
  LayoutDashboard,
  Users,
  TrendingUp,
  Settings,
  LogOut,
  PlusCircle,
} from 'lucide-react';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const navigation = [
  {
    name: 'Dashboard',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    name: 'My Chamas',
    href: '/dashboard/chamas',
    icon: PiggyBank,
  },
  {
    name: 'Members',
    href: '/dashboard/members',
    icon: Users,
  },
  {
    name: 'Analytics',
    href: '/dashboard/analytics',
    icon: TrendingUp,
  },
  {
    name: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();

  return (
    <div
      className="flex h-full w-64 flex-col bg-card border-r border-border"
      aria-label="Main navigation"
      role="navigation"
    >
      {/* Logo & Brand */}
      <div className="flex h-16 items-center border-b border-border px-6">
        <Link
          href="/dashboard"
          className="flex items-center space-x-2"
          aria-label="Chama Wallet - Go to dashboard home"
        >
          <PiggyBank className="h-8 w-8 text-primary" aria-hidden="true" />
          <span className="text-xl font-bold">Chama Wallet</span>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-2" aria-label="Application menu">
        <div className="space-y-2">
          <div className="px-3 py-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Overview
            </h3>
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  'flex items-center space-x-3 px-3 py-2 text-sm font-medium rounded-md transition-colors',
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="pt-6 space-y-2">
          <div className="px-3 py-2">
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Quick Actions
            </h3>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full justify-start"
            asChild
          >
            <Link href="/dashboard/chamas/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              New Chama
            </Link>
          </Button>
        </div>
      </nav>

      {/* User Info & Logout */}
      <div className="border-t border-border p-4 space-y-3">
        {/* User Profile */}
        <div className="flex items-center justify-between px-3 py-2 rounded-md bg-muted/50">
          <div className="flex items-center space-x-3">
            <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center">
              <span className="text-sm font-semibold text-primary-foreground">
                {user?.user.email?.[0]?.toUpperCase() || 'U'}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {user?.user.email?.split('@')[0]}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {user?.user.role}
              </p>
            </div>
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>

        {/* Logout Button */}
        <Button
          variant="outline"
          size="sm"
          className="w-full justify-start"
          onClick={logout}
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  );
}
