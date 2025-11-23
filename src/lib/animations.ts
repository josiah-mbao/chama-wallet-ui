import { Variants, Transition, AnimatePresence, motion, useInView, useAnimation, useMotionValue, useTransform } from 'framer-motion';
import { useEffect } from 'react';

// Preset animation configurations
export const animations = {
  // Fade animations
  fadeIn: {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  },

  fadeInUp: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  },

  fadeInDown: {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: 20 },
  },

  // Scale animations
  scaleIn: {
    initial: { opacity: 0, scale: 0.95 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.95 },
  },

  scaleInHover: {
    initial: { scale: 1 },
    whileHover: { scale: 1.05 },
    whileTap: { scale: 0.95 },
  },

  // Slide animations
  slideInLeft: {
    initial: { opacity: 0, x: -20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  },

  slideInRight: {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: 20 },
  },

  // Stagger animations
  staggerContainer: {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  },

  staggerItem: {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
  },

  // Loading animations
  pulse: {
    animate: {
      scale: [1, 1.1, 1],
      transition: {
        duration: 0.3,
        times: [0, 0.5, 1],
      },
    },
  },

  bounce: {
    animate: {
      scale: [1, 1.2, 0.8, 1.1, 0.9, 1],
      transition: {
        duration: 0.6,
        times: [0, 0.2, 0.4, 0.6, 0.8, 1],
      },
    },
  },

  // Page transitions
  pageSlideLeft: {
    initial: { opacity: 0, x: 50 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -50 },
    transition: { duration: 0.3, ease: 'easeInOut' },
  },

  pageSlideUp: {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -50 },
    transition: { duration: 0.3, ease: 'easeInOut' },
  },

  // Interactive elements
  buttonHover: {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.1 },
  },

  cardHover: {
    whileHover: {
      y: -4,
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    },
    transition: { duration: 0.2 },
  },

  // Loading states
  skeletonPulse: {
    animate: {
      background: [
        'linear-gradient(110deg, transparent 40%, rgba(255,255,255,0.5) 50%, transparent 60%)',
      ],
      backgroundSize: '200% 100%',
      backgroundPosition: ['-200% 0', '200% 0'],
    },
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'linear',
    },
  },

  // Success/error animations
  checkmark: {
    initial: { scale: 0, opacity: 0 },
    animate: { scale: 1, opacity: 1 },
    transition: { type: 'spring', stiffness: 400, damping: 17 },
  },

  errorShake: {
    animate: {
      x: [-10, 10, -10, 10, 0],
      transition: { duration: 0.5 },
    },
  },
};

// Standard transitions
export const transitions = {
  smooth: { duration: 0.3, ease: 'easeInOut' },
  bounce: { duration: 0.5, ease: 'easeOut' },
  spring: { type: 'spring', stiffness: 400, damping: 17 },
  fast: { duration: 0.15, ease: 'easeOut' },
};

// Utility hooks
export function useScrollAnimation() {
  const controls = useAnimation();

  const handleScroll = () => {
    const element = document.querySelector('.animate-on-scroll');
    if (element) {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight * 0.8) {
        controls.start('animate');
      }
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, [controls]);

  return controls;
}

export function useHoverAnimation() {
  const scale = useMotionValue(1);
  const rotate = useTransform(scale, [1, 1.1], [0, 5]);

  return { scale, rotate };
}

// Export Framer Motion components for convenience
export { motion, AnimatePresence, useInView, useAnimation };

// Custom animation wrapper components
export const MotionDiv = motion.div;
export const MotionButton = motion.button;
export const MotionSpan = motion.span;
export const MotionP = motion.p;
export const MotionH1 = motion.h1;
export const MotionH2 = motion.h2;
export const MotionH3 = motion.h3;
