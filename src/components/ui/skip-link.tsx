'use client';

import { useState, useEffect } from 'react';

export function SkipLink() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Show skip link when Tab is pressed
      if (e.key === 'Tab' && !isVisible) {
        setIsVisible(true);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      // Hide skip link when clicking outside or on escape
      if (!(e.target as Element)?.closest('.skip-link')) {
        setIsVisible(false);
      }
    };

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsVisible(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isVisible]);

  const handleSkipToContent = () => {
    const mainContent = document.querySelector('main') || document.querySelector('[role="main"]');
    if (mainContent) {
      (mainContent as HTMLElement).focus();
      (mainContent as HTMLElement).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsVisible(false);
  };

  const handleSkipToNavigation = () => {
    const navigation = document.querySelector('nav') || document.querySelector('[role="navigation"]');
    if (navigation) {
      (navigation as HTMLElement).focus();
    }
    setIsVisible(false);
  };

  return (
    <>
      {/* Skip Links - Always available but only visible on keyboard focus */}
      <div
        className={`skip-link fixed top-4 left-4 z-50 transition-opacity duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: isVisible ? 'translateY(0)' : 'translateY(-100%)',
        }}
      >
        <button
          onClick={handleSkipToContent}
          className="mr-4 px-4 py-2 bg-primary text-primary-foreground rounded-md shadow-lg focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:outline-none"
          aria-label="Skip to main content"
        >
          Skip to main content
        </button>
        <button
          onClick={handleSkipToNavigation}
          className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md shadow-lg focus:ring-2 focus:ring-secondary focus:ring-offset-2 focus:outline-none"
          aria-label="Skip to navigation"
        >
          Skip to navigation
        </button>
      </div>

      {/* Screen reader announcement for skip links */}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
        id="skip-link-announcement"
      >
        {isVisible
          ? 'Skip navigation links are now visible. Use Tab to navigate or Escape to hide.'
          : ''}
      </div>
    </>
  );
}
