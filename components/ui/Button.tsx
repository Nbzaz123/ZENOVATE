'use client';

import { type ReactNode, type ButtonHTMLAttributes } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}

const baseClasses =
  'rounded-lg font-semibold transition-all duration-300 inline-flex items-center justify-center gap-2 cursor-pointer';

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-gradient-brand text-white hover:shadow-[0_0_30px_rgba(23,51,230,0.3)]',
  secondary:
    'border border-navy text-navy hover:bg-navy hover:text-white',
  ghost: 'text-navy hover:text-primary',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  href,
  onClick,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  const classes = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${
    disabled ? 'opacity-50 pointer-events-none' : ''
  } ${className}`;

  if (href) {
    return (
      <motion.div
        whileHover={variant === 'primary' ? { scale: 1.02 } : undefined}
        whileTap={{ scale: 0.98 }}
        className="inline-block"
      >
        <Link href={href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      whileHover={variant === 'primary' ? { scale: 1.02 } : undefined}
      whileTap={{ scale: 0.98 }}
    >
      {children}
    </motion.button>
  );
}
