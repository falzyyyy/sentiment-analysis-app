'use client';

import { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface BrutalButtonProps {
  variant?: 'primary' | 'danger' | 'success' | 'ghost' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  children: ReactNode;
  className?: string;
  disabled?: boolean;
  id?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

const variantStyles = {
  primary: 'bg-brutal-yellow text-brutal-black hover:bg-yellow-400',
  danger: 'bg-brutal-red text-brutal-white hover:bg-red-600',
  success: 'bg-brutal-green text-brutal-black hover:bg-green-400',
  ghost: 'bg-brutal-white text-brutal-black hover:bg-brutal-gray',
  dark: 'bg-brutal-black text-brutal-white hover:bg-gray-800',
};

const sizeStyles = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function BrutalButton({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  children,
  className = '',
  disabled,
  id,
  onClick,
  type = 'button',
}: BrutalButtonProps) {
  const motionProps: HTMLMotionProps<'button'> = {
    whileHover: disabled ? undefined : { x: -2, y: -2 },
    whileTap: disabled ? undefined : { x: 4, y: 4, boxShadow: '0px 0px 0px 0px #000000' },
  };

  return (
    <motion.button
      {...motionProps}
      id={id}
      type={type}
      className={`
        relative border-4 border-brutal-black font-bold font-mono uppercase tracking-wider
        shadow-brutal transition-all duration-100 cursor-pointer select-none
        disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
      disabled={disabled || isLoading}
      onClick={onClick}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <span className="inline-block w-2 h-2 bg-current animate-pulse" />
          <span className="inline-block w-2 h-2 bg-current animate-pulse [animation-delay:200ms]" />
          <span className="inline-block w-2 h-2 bg-current animate-pulse [animation-delay:400ms]" />
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
}
