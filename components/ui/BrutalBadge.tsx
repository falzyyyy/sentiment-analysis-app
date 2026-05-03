'use client';

interface BrutalBadgeProps {
  label: string;
  variant?: 'positive' | 'negative' | 'neutral' | 'info';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const variantStyles = {
  positive: 'bg-brutal-green text-brutal-black border-brutal-black',
  negative: 'bg-brutal-red text-brutal-white border-brutal-black',
  neutral: 'bg-brutal-blue text-brutal-white border-brutal-black',
  info: 'bg-brutal-yellow text-brutal-black border-brutal-black',
};

const sizeStyles = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

export default function BrutalBadge({
  label,
  variant = 'info',
  size = 'md',
  className = '',
}: BrutalBadgeProps) {
  return (
    <span
      className={`
        inline-block border-2 border-brutal-black font-mono font-bold uppercase tracking-wider
        shadow-brutal-sm select-none
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {label}
    </span>
  );
}
