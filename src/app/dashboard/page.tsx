'use client';

import { DashboardShell } from '@/components/dashboard/dashboard-shell';
import { DashboardSidebar } from '@/components/dashboard/dashboard-sidebar';
import { Skeleton } from '@/components/ui/skeleton';
import { AnimatedCard, StaggeredGrid } from '@/components/ui/animated-card';
import { motion } from 'framer-motion';
import ErrorBoundary from '@/components/error-boundary';
import { useAuth } from '@/hooks/use-auth';
import { Loader2, PiggyBank, DollarSign, Users, User } from 'lucide-react';
import { animations } from '@/lib/animations';

function DashboardContent() {
  const { user, isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <div className="flex h-screen">
        {/* Sidebar Skeleton */}
        <div className="flex h-full w-64 flex-col border-r border-border">
          <div className="h-16 border-b border-border px-6">
            <Skeleton className="h-8 w-32 mt-2" />
          </div>
          <div className="flex-1 px-4 py-6 space-y-4">
            <Skeleton className="h-6 w-24" />
            <div className="space-y-3">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
            <Skeleton className="h-6 w-28 mt-8" />
            <Skeleton className="h-10 w-full" />
          </div>
          <div className="border-t border-border p-4 space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full" />
          </div>
        </div>

        <main className="flex-1 overflow-auto">
          <div className="flex-1 space-y-4 p-8 pt-6">
            {/* Header Skeleton */}
            <div className="space-y-2">
              <Skeleton className="h-8 w-64" />
              <Skeleton className="h-4 w-96" />
            </div>

            {/* Stats Cards Skeleton */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="rounded-lg border bg-card p-6">
                  <div className="flex items-center space-x-2">
                    <Skeleton className="h-4 w-4 rounded-full" />
                    <Skeleton className="h-4 w-24" />
                  </div>
                  <Skeleton className="h-8 w-16 mt-2" />
                  <Skeleton className="h-3 w-20 mt-2" />
                </div>
              ))}
            </div>

            {/* Content Area Skeleton */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border bg-card p-6 space-y-4">
                <Skeleton className="h-6 w-32" />
                <div className="space-y-3">
                  {[...Array(3)].map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full" />
                  ))}
                </div>
              </div>
              <div className="rounded-lg border bg-card p-6 space-y-4">
                <Skeleton className="h-6 w-40" />
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <Skeleton className="h-6 w-6 rounded-full flex-shrink-0" />
                      <div className="space-y-1">
                        <Skeleton className="h-4 w-32" />
                        <Skeleton className="h-3 w-48" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        <div className="flex flex-col items-center space-y-4 text-center">
          <p className="text-muted-foreground">Please log in to access the dashboard.</p>
          <a
            href="/auth/login"
            className="inline-flex items-center justify-center rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
          >
            Go to Login
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen">
      <DashboardSidebar />
      <main className="flex-1 overflow-auto">
        <DashboardShell>
          <div className="space-y-6">
            {/* Welcome Header */}
            <div className="flex flex-col space-y-2">
              <h1 className="text-3xl font-bold tracking-tight">
                Welcome back, {user?.user.email?.split('@')[0]}!
              </h1>
              <p className="text-muted-foreground">
                Manage your chamas, track contributions, and grow your savings community.
              </p>
            </div>

            {/* Quick Stats Cards */}
            <StaggeredGrid>
              <AnimatedCard variant="stagger" className="border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-950/20">
                <div className="flex items-center space-x-2">
                  <motion.div
                    className="h-4 w-4 rounded-full bg-green-500"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                  />
                  <p className="text-sm font-medium">Active Chamas</p>
                </div>
                <p className="text-2xl font-bold mt-2">0</p>
                <p className="text-xs text-muted-foreground mt-1">
                  You own 0 chamas
                </p>
              </AnimatedCard>

              <AnimatedCard variant="stagger" className="border-blue-200 bg-blue-50/50 dark:border-blue-800 dark:bg-blue-950/20">
                <div className="flex items-center space-x-2">
                  <motion.div
                    className="h-4 w-4 rounded-full bg-blue-500"
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  />
                  <p className="text-sm font-medium">Total Contributions</p>
                </div>
                <p className="text-2xl font-bold mt-2">KES 0</p>
                <p className="text-xs text-muted-foreground mt-1">
                  This month
                </p>
              </AnimatedCard>

              <AnimatedCard variant="stagger" className="border-purple-200 bg-purple-50/50 dark:border-purple-800 dark:bg-purple-950/20">
                <div className="flex items-center space-x-2">
                  <motion.div
                    className="h-4 w-4 rounded-full bg-purple-500"
                    whileHover={{ scale: 1.1, rotate: 15 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 10 }}
                  />
                  <p className="text-sm font-medium">Members</p>
                </div>
                <p className="text-2xl font-bold mt-2">0</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Active members
                </p>
              </AnimatedCard>

              <AnimatedCard variant="stagger" className="border-orange-200 bg-orange-50/50 dark:border-orange-800 dark:bg-orange-950/20">
                <div className="flex items-center space-x-2">
                  <motion.div
                    className="h-4 w-4 rounded-full bg-orange-500"
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.8, 1, 0.8]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  <p className="text-sm font-medium">Role</p>
                </div>
                <p className="text-2xl font-bold mt-2 capitalize">
                  {user?.user.role}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your permissions
                </p>
              </AnimatedCard>
            </StaggeredGrid>

            {/* Recent Activity / Quick Actions */}
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-sm font-semibold text-primary">+</span>
                      </div>
                      <span className="font-medium">Create New Chama</span>
                    </div>
                  </button>

                  <button className="w-full flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center">
                        <span className="text-sm font-semibold text-secondary-foreground">👥</span>
                      </div>
                      <span className="font-medium">Join Existing Chama</span>
                    </div>
                  </button>

                  <button className="w-full flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center">
                        <span className="text-sm font-semibold">📊</span>
                      </div>
                      <span className="font-medium">View Analytics</span>
                    </div>
                  </button>
                </div>
              </div>

              <div className="rounded-lg border bg-card p-6">
                <h3 className="text-lg font-semibold mb-4">Getting Started</h3>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">1</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Create Your First Chama</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Set up a savings group with friends and family
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">2</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Invite Members</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add trusted members to your chama group
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-xs font-semibold text-primary">3</span>
                    </div>
                    <div>
                      <p className="font-medium text-sm">Start Contributing</p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Make regular contributions and track your progress
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </DashboardShell>
      </main>
    </div>
  );
}

// This page needs to be a client component for auth checking
export default function DashboardPage() {
  return (
    <ErrorBoundary>
      <DashboardContent />
    </ErrorBoundary>
  );
}
