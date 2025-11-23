import { cn } from "@/lib/utils";

// Custom focus ring component for better accessibility
interface FocusRingProps {
  children: React.ReactNode;
  className?: string;
}

export function FocusRing({ children, className }: FocusRingProps) {
  return (
    <div
      className={cn(
        // Base styles for focus-visible
        "focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2",
        "focus-within:outline-none",
        // High contrast for better visibility
        "focus-within:ring-offset-background",
        // Animation for smooth focus transitions
        "focus-within:transition-all focus-within:duration-150",
        className
      )}
    >
      {children}
    </div>
  );
}

// Hook for managing focus and announcements
export function useAccessibility() {
  const announceToScreenReader = (message: string, priority: 'polite' | 'assertive' = 'polite') => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.style.position = 'absolute';
    announcement.style.left = '-10000px';
    announcement.style.width = '1px';
    announcement.style.height = '1px';
    announcement.style.overflow = 'hidden';

    document.body.appendChild(announcement);
    announcement.textContent = message;

    // Clean up after announcement
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  };

  const focusElement = (element: HTMLElement | null) => {
    if (element && element.focus) {
      element.focus();
      // Announce focus for screen readers
      if (element.getAttribute('aria-label') || element.textContent) {
        const label = element.getAttribute('aria-label') || element.textContent || 'Element';
        announceToScreenReader(`Focused on ${label}`, 'polite');
      }
    }
  };

  const trapFocus = (container: HTMLElement) => {
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0] as HTMLElement;
    const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => container.removeEventListener('keydown', handleKeyDown);
  };

  return {
    announceToScreenReader,
    focusElement,
    trapFocus,
  };
}
