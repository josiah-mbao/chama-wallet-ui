'use client';

import { motion } from 'framer-motion';
import { Button, ButtonProps } from './button';
import { animations } from '@/lib/animations';

interface AnimatedButtonProps extends Omit<ButtonProps, 'variant'> {
  variant?: ButtonProps['variant'];
  animation?: 'hover' | 'pulse' | 'bounce' | 'scale' | 'none';
  children: React.ReactNode;
}

export function AnimatedButton({
  animation = 'hover',
  className,
  children,
  disabled,
  ...props
}: AnimatedButtonProps) {
  const animationVariants = {
    hover: animations.buttonHover,
    pulse: animations.pulse,
    bounce: animations.bounce,
    scale: animations.scaleInHover,
    none: {},
  };

  return (
    <motion.div
      {...animationVariants[animation]}
      className={className}
    >
      <Button disabled={disabled} {...props}>
        {children}
      </Button>
    </motion.div>
  );
}

// Success state animation
export function AnimatedSuccessButton({
  onSuccess,
  children,
  className,
  ...props
}: {
  onSuccess?: boolean;
  children: React.ReactNode;
} & ButtonProps) {
  return (
    <motion.div
      initial={{ scale: 1, opacity: 1 }}
      animate={onSuccess ? { scale: [1, 1.2, 1], opacity: 1 } : { scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Button className={className} {...props}>
        {onSuccess ? '✓' : children}
      </Button>
    </motion.div>
  );
}

// Loading state animation
export function AnimatedLoadingButton({
  loading,
  children,
  loadingText = 'Loading...',
  ...props
}: {
  loading?: boolean;
  loadingText?: string;
} & ButtonProps) {
  return (
    <motion.div
      animate={loading ? { opacity: 0.7 } : animations.buttonHover}
      transition={{ duration: 0.2 }}
    >
      <Button disabled={loading} {...props}>
        <motion.span
          animate={loading ? { rotate: 360 } : { rotate: 0 }}
          transition={loading ? { duration: 1, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
          className="mr-2"
        >
          {loading ? '⟳' : ''}
        </motion.span>
        {loading ? loadingText : children}
      </Button>
    </motion.div>
  );
}
