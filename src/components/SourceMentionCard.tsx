'use client';

import { SourceMention } from '@/types';
import { getSignalConfig } from '@/lib/signals';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ExternalLink } from 'lucide-react';

interface SourceMentionCardProps {
  mention: SourceMention;
}

export default function SourceMentionCard({ mention }: SourceMentionCardProps) {
  const config = getSignalConfig(mention.sentiment);

  return (
    <div className={`
      p-4 rounded-xl border-l-4 bg-white shadow-sm
      hover:shadow-md transition-shadow
      ${config.color.replace('text-', 'border-')}
    `}>
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-xl">{mention.source.logo}</span>
          <div>
            <h4 className="font-semibold text-gray-800">{mention.source.name}</h4>
            <span className="text-xs text-gray-500">
              {formatDistanceToNow(new Date(mention.publishedAt), {
                addSuffix: true,
                locale: ptBR,
              })}
            </span>
          </div>
        </div>
        <div className={`
          flex items-center gap-1 px-2 py-1 rounded-full text-sm
          ${config.bgColor} ${config.color}
        `}>
          <span>{config.emoji}</span>
          <span className="font-bold">{config.arrow}</span>
        </div>
      </div>

      {/* Content */}
      <p className="text-gray-700 text-sm leading-relaxed mb-3">
        {mention.content}
      </p>

      {/* Link */}
      <a
        href={mention.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline"
      >
        <ExternalLink size={14} />
        Ver fonte original
      </a>
    </div>
  );
}
