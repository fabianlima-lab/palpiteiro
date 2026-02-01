'use client';

import { Source } from '@/types';

interface SourceBadgeProps {
  source: Source;
  onClick?: () => void;
}

export default function SourceBadge({ source, onClick }: SourceBadgeProps) {
  const typeColors = {
    portal: 'bg-blue-100 text-blue-700 border-blue-200',
    specialized: 'bg-purple-100 text-purple-700 border-purple-200',
    influencer: 'bg-amber-100 text-amber-700 border-amber-200',
  };

  const typeLabels = {
    portal: 'Portal',
    specialized: 'Especializado',
    influencer: 'Influenciador',
  };

  return (
    <button
      onClick={onClick}
      className={`
        inline-flex items-center gap-2 px-3 py-1.5 rounded-full
        border transition-all hover:scale-105 hover:shadow-md
        ${typeColors[source.type]}
      `}
    >
      <span className="text-lg">{source.logo}</span>
      <span className="font-medium text-sm">{source.name}</span>
      <span className="text-xs opacity-70">({typeLabels[source.type]})</span>
    </button>
  );
}
