'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { animations } from '@/lib/animations';

interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  variant?: 'hover' | 'entrance' | 'scale' | 'stagger' | 'none';
  delay?: number;
  duration?: number;
  hover?: boolean;
}

export function AnimatedCard({
  children,
  className,
  variant = 'hover',
  delay = 0,
  duration = 0.3,
  hover = true,
}: AnimatedCardProps) {
  const entranceVariants = {
    hover: animations.cardHover,
    entrance: {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { duration, delay, ease: 'easeOut' },
    },
    scale: {
      initial: { scale: 0.95, opacity: 0 },
      animate: { scale: 1, opacity: 1 },
      transition: { duration, delay, ease: 'easeOut' },
    },
    stagger: {
      initial: { opacity: 0, y: 20, scale: 0.95 },
      animate: { opacity: 1, y: 0, scale: 1 },
      transition: { duration, delay, type: 'spring', stiffness: 100 },
    },
    none: {
      initial: { opacity: 1 },
      animate: { opacity: 1 },
    },
  };

  const hoverEffects = hover
    ? {
        whileHover: {
          y: -4,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        },
        whileTap: { y: -2 },
        transition: { duration: 0.2 },
      }
    : {};

  return (
    <motion.div
      className={cn("rounded-lg border bg-card p-6", className)}
      variants={entranceVariants[variant]}
      initial="initial"
      animate="animate"
      {...hoverEffects}
    >
      {children}
    </motion.div>
  );
}

// Staggered container for multiple cards
interface StaggeredGridProps {
  children: ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggeredGrid({ children, className, staggerDelay = 0.1 }: StaggeredGridProps) {
  return (
    <motion.div
      className={cn("grid gap-4 md:grid-cols-2 lg:grid-cols-4", className)}
      variants={animations.staggerContainer}
      initial="initial"
      animate="animate"
    >
      {children}
    </motion.div>
  );
}

// Page transition wrapper
interface PageTransitionProps {
  children: ReactNode;
  className?: string;
}

export function PageTransition({ children, className }: PageTransitionProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{
        duration: 0.3,
        ease: 'easeInOut',
        type: 'tween',
      }}
    >
      {children}
    </motion.div>
  );
}
