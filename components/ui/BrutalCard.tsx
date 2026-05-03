'use client';

import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface BrutalCardProps {
  children: ReactNode;
  color?: string;
  hoverable?: boolean;
  className?: string;
  shadowColor?: string;
}

export default function BrutalCard({
  children,
  color = 'bg-brutal-white',
  hoverable = false,
  className = '',
  shadowColor,
}: BrutalCardProps) {
  const shadowStyle = shadowColor
    ? { boxShadow: `8px 8px 0px 0px ${shadowColor}` }
    : undefined;

  if (hoverable) {
    return (
      <motion.div
        whileHover={{ x: -4, y: -4, boxShadow: `12px 12px 0px 0px ${shadowColor || '#000000'}` }}
        className={`border-4 border-brutal-black p-6 ${color} ${!shadowColor ? 'shadow-brutal' : ''} ${className}`}
        style={shadowStyle}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <div
      className={`border-4 border-brutal-black p-6 ${color} ${!shadowColor ? 'shadow-brutal' : ''} ${className}`}
      style={shadowStyle}
    >
      {children}
    </div>
  );
}
