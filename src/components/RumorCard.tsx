'use client';

import { Rumor } from '@/types';
import SignalBadge from './SignalBadge';
import { TrendingUp, TrendingDown, Minus, MessageSquare, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface RumorCardProps {
  rumor: Rumor;
  onClick: () => void;
}

export default function RumorCard({ rumor, onClick }: RumorCardProps) {
  const trendingIcon = {
    up: <TrendingUp className="text-green-500" size={20} />,
    down: <TrendingDown className="text-red-500" size={20} />,
    stable: <Minus className="text-gray-400" size={20} />,
  };

  const categoryLabels = {
    transfer: '⚽ Transferência',
    politics: '🏛️ Política',
    entertainment: '🎬 Entretenimento',
    business: '💼 Negócios',
    sports: '🏆 Esportes',
  };

  // Contar fontes por tipo
  const portalCount = rumor.mentions.filter(m => m.source.type === 'portal').length;
  const specializedCount = rumor.mentions.filter(m => m.source.type === 'specialized').length;
  const influencerCount = rumor.mentions.filter(m => m.source.type === 'influencer').length;

  return (
    <div
      onClick={onClick}
      className="
        bg-white rounded-2xl shadow-md hover:shadow-xl
        transition-all duration-300 cursor-pointer
        border border-gray-100 overflow-hidden
        hover:scale-[1.02] hover:border-blue-200
      "
    >
      {/* Image */}
      {rumor.imageUrl && (
        <div className="relative h-48 overflow-hidden">
          <img
            src={rumor.imageUrl}
            alt={rumor.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium">
              {categoryLabels[rumor.category]}
            </span>
          </div>
          <div className="absolute top-3 right-3">
            {trendingIcon[rumor.trending]}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-5">
        {/* Signal Badge */}
        <div className="mb-3">
          <SignalBadge level={rumor.signal} size="md" />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
          {rumor.title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {rumor.description}
        </p>

        {/* Source Summary */}
        <div className="flex flex-wrap gap-2 mb-4">
          {portalCount > 0 && (
            <span className="px-2 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
              🌐 {portalCount} {portalCount === 1 ? 'portal' : 'portais'}
            </span>
          )}
          {specializedCount > 0 && (
            <span className="px-2 py-1 bg-purple-50 text-purple-700 rounded-full text-xs font-medium">
              📰 {specializedCount} {specializedCount === 1 ? 'especializado' : 'especializados'}
            </span>
          )}
          {influencerCount > 0 && (
            <span className="px-2 py-1 bg-amber-50 text-amber-700 rounded-full text-xs font-medium">
              👤 {influencerCount} {influencerCount === 1 ? 'influenciador' : 'influenciadores'}
            </span>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between text-sm text-gray-500 pt-3 border-t">
          <div className="flex items-center gap-1">
            <MessageSquare size={14} />
            <span>{rumor.mentions.length} fontes</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock size={14} />
            <span>
              {formatDistanceToNow(new Date(rumor.updatedAt), {
                addSuffix: true,
                locale: ptBR,
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
