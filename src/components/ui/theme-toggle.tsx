'use client';

import * as React from 'react';
import { Moon, Sun, Monitor } from 'lucide-react';
import { useTheme } from 'next-themes';
import { motion } from 'framer-motion';

import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();
  const { info } = useToast();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleThemeChange = (newTheme: string, themeName: string) => {
    setTheme(newTheme);
    setIsOpen(false);
    info('Theme changed', {
      description: `Switched to ${themeName} mode`,
      duration: 1500,
    });
  };

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        <Button
          variant="ghost"
          size="sm"
          className="relative h-8 w-8 rounded-full p-0"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle theme menu"
          aria-expanded={isOpen}
          aria-haspopup="menu"
        >
          <motion.div
            animate={{
              rotate: theme === 'dark' ? 45 : theme === 'system' ? 15 : 0,
            }}
            transition={{ duration: 0.2 }}
          >
            {theme === 'light' && <Sun className="h-[1.2rem] w-[1.2rem]" />}
            {theme === 'dark' && <Moon className="h-[1.2rem] w-[1.2rem]" />}
            {theme === 'system' && <Monitor className="h-[1.2rem] w-[1.2rem]" />}
          </motion.div>
          <span className="sr-only">Toggle theme</span>
        </Button>
      </motion.div>

      {isOpen && (
        <>
          {/* Overlay to close menu */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />

          {/* Custom dropdown menu */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.1 }}
            className="absolute right-0 top-10 z-50 min-w-[8rem] rounded-md border bg-popover p-1 text-popover-foreground shadow-md"
            role="menu"
          >
            <button
              onClick={() => handleThemeChange('light', 'light')}
              className="flex w-full items-center space-x-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
              role="menuitem"
            >
              <Sun className="h-4 w-4" />
              <span>Light</span>
              {theme === 'light' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto h-2 w-2 rounded-full bg-primary"
                />
              )}
            </button>
            <button
              onClick={() => handleThemeChange('dark', 'dark')}
              className="flex w-full items-center space-x-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
              role="menuitem"
            >
              <Moon className="h-4 w-4" />
              <span>Dark</span>
              {theme === 'dark' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto h-2 w-2 rounded-full bg-primary"
                />
              )}
            </button>
            <button
              onClick={() => handleThemeChange('system', 'system')}
              className="flex w-full items-center space-x-2 rounded-sm px-2 py-1.5 text-sm hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none"
              role="menuitem"
            >
              <Monitor className="h-4 w-4" />
              <span>System</span>
              {theme === 'system' && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="ml-auto h-2 w-2 rounded-full bg-primary"
                />
              )}
            </button>
          </motion.div>
        </>
      )}
    </div>
  );
}

// Compact toggle for smaller spaces
export function CompactThemeToggle() {
  const { setTheme, theme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Button variant="ghost" size="sm" className="h-8 w-8 rounded-full p-0">
        <Sun className="h-4 w-4" />
      </Button>
    );
  }

  const toggleTheme = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  const getIcon = () => {
    if (theme === 'light') return <Sun className="h-[1.2rem] w-[1.2rem]" />;
    if (theme === 'dark') return <Moon className="h-[1.2rem] w-[1.2rem]" />;
    return <Monitor className="h-[1.2rem] w-[1.2rem]" />;
  };

  return (
    <motion.button
      onClick={toggleTheme}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border bg-background text-foreground shadow-sm hover:bg-accent hover:text-accent-foreground"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      aria-label="Toggle theme"
      title={`Current theme: ${theme}. Click to cycle themes.`}
    >
      <motion.div
        key={theme}
        initial={{ rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={{ rotate: 90, opacity: 0 }}
        transition={{ duration: 0.2 }}
      >
        {getIcon()}
      </motion.div>
    </motion.button>
  );
}

// Hook for programmatic theme control
export function useThemeToggle() {
  const { theme, setTheme } = useTheme();

  const isDark = theme === 'dark';
  const isLight = theme === 'light';
  const isSystem = theme === 'system';

  const setDark = () => setTheme('dark');
  const setLight = () => setTheme('light');
  const setSystem = () => setTheme('system');

  const toggle = () => {
    if (theme === 'light') {
      setTheme('dark');
    } else if (theme === 'dark') {
      setTheme('system');
    } else {
      setTheme('light');
    }
  };

  return {
    theme,
    isDark,
    isLight,
    isSystem,
    setDark,
    setLight,
    setSystem,
    toggle,
  };
}
