interface DashboardShellProps {
  children: React.ReactNode;
}

export function DashboardShell({ children }: DashboardShellProps) {
  return (
    <main
      className="flex-1 space-y-4 p-8 pt-6 overflow-auto focus:outline-none"
      role="main"
      aria-label="Dashboard content"
      tabIndex={-1}
    >
      {children}
    </main>
  );
}
