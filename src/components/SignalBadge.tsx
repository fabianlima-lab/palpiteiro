'use client';

import { SentimentLevel } from '@/types';
import { getSignalConfig } from '@/lib/signals';

interface SignalBadgeProps {
  level: SentimentLevel;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  showArrow?: boolean;
}

export default function SignalBadge({
  level,
  size = 'md',
  showLabel = true,
  showArrow = true,
}: SignalBadgeProps) {
  const config = getSignalConfig(level);

  const sizeClasses = {
    sm: 'text-sm px-2 py-1',
    md: 'text-base px-3 py-1.5',
    lg: 'text-lg px-4 py-2',
  };

  const emojiSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
  };

  return (
    <div
      className={`
        inline-flex items-center gap-2 rounded-full font-medium
        ${config.bgColor} ${config.color} ${sizeClasses[size]}
      `}
    >
      <span className={emojiSizes[size]}>{config.emoji}</span>
      {showArrow && (
        <span className="font-bold text-xl">{config.arrow}</span>
      )}
      {showLabel && (
        <span className="font-semibold">{config.label}</span>
      )}
    </div>
  );
}
