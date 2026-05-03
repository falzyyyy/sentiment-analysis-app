'use client';

import { TextareaHTMLAttributes } from 'react';

interface BrutalInputProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  charCount?: boolean;
  maxChars?: number;
}

export default function BrutalInput({
  label,
  charCount = false,
  maxChars = 500,
  className = '',
  value,
  ...props
}: BrutalInputProps) {
  const currentLength = typeof value === 'string' ? value.length : 0;

  return (
    <div className="w-full">
      {label && (
        <label className="block font-mono font-bold text-sm uppercase tracking-widest mb-2 text-brutal-black">
          {label}
        </label>
      )}
      <div className="relative">
        <textarea
          value={value}
          className={`
            w-full border-4 border-brutal-black bg-brutal-white p-4
            font-mono text-base text-brutal-black placeholder:text-gray-400
            shadow-brutal-sm focus:shadow-brutal focus:outline-none
            transition-shadow duration-150 resize-none
            ${className}
          `}
          maxLength={maxChars}
          {...props}
        />
        {charCount && (
          <span className="absolute bottom-3 right-4 font-mono text-xs text-gray-400">
            {currentLength}/{maxChars}
          </span>
        )}
      </div>
    </div>
  );
}
