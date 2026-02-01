'use client';

import { Rumor } from '@/types';
import SignalBadge from './SignalBadge';
import SourceMentionCard from './SourceMentionCard';
import { X, TrendingUp, TrendingDown, Minus, Calendar, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

interface RumorModalProps {
  rumor: Rumor;
  onClose: () => void;
}

export default function RumorModal({ rumor, onClose }: RumorModalProps) {
  const trendingInfo = {
    up: { icon: <TrendingUp className="text-green-500" size={20} />, label: 'Em alta', color: 'text-green-600' },
    down: { icon: <TrendingDown className="text-red-500" size={20} />, label: 'Em queda', color: 'text-red-600' },
    stable: { icon: <Minus className="text-gray-400" size={20} />, label: 'Estável', color: 'text-gray-600' },
  };

  const categoryLabels = {
    transfer: '⚽ Transferência',
    politics: '🏛️ Política',
    entertainment: '🎬 Entretenimento',
    business: '💼 Negócios',
    sports: '🏆 Esportes',
  };

  // Agrupar menções por tipo de fonte
  const portalMentions = rumor.mentions.filter(m => m.source.type === 'portal');
  const specializedMentions = rumor.mentions.filter(m => m.source.type === 'specialized');
  const influencerMentions = rumor.mentions.filter(m => m.source.type === 'influencer');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-3xl max-h-[90vh] bg-gray-50 rounded-3xl shadow-2xl overflow-hidden">
        {/* Header Image */}
        {rumor.imageUrl && (
          <div className="relative h-56">
            <img
              src={rumor.imageUrl}
              alt={rumor.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="absolute bottom-4 left-6 right-6">
              <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium mb-2">
                {categoryLabels[rumor.category]}
              </span>
              <h2 className="text-2xl font-bold text-white">{rumor.title}</h2>
            </div>
          </div>
        )}

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors"
        >
          <X size={20} />
        </button>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-14rem)]">
          {/* Signal & Trending */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <SignalBadge level={rumor.signal} size="lg" />
            <div className={`flex items-center gap-2 ${trendingInfo[rumor.trending].color}`}>
              {trendingInfo[rumor.trending].icon}
              <span className="font-medium">{trendingInfo[rumor.trending].label}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-700 text-lg mb-6">{rumor.description}</p>

          {/* Meta Info */}
          <div className="flex flex-wrap gap-4 mb-8 text-sm text-gray-500">
            <div className="flex items-center gap-1">
              <Calendar size={16} />
              <span>Criado em {format(new Date(rumor.createdAt), "dd 'de' MMMM", { locale: ptBR })}</span>
            </div>
            <div className="flex items-center gap-1">
              <RefreshCw size={16} />
              <span>Atualizado em {format(new Date(rumor.updatedAt), "dd 'de' MMMM 'às' HH:mm", { locale: ptBR })}</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-8">
            <p className="text-blue-800 text-sm">
              <strong>ℹ️ Como funciona:</strong> Analisamos diversas fontes para determinar a tendência deste rumor.
              Os sinais visuais representam nossa análise qualitativa baseada na convergência das informações.
              Clique nas fontes abaixo para ver o conteúdo original.
            </p>
          </div>

          {/* Sources Sections */}
          <div className="space-y-8">
            {/* Portais */}
            {portalMentions.length > 0 && (
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">🌐</span>
                  Portais de Notícias
                  <span className="text-sm font-normal text-gray-500">
                    ({portalMentions.length} {portalMentions.length === 1 ? 'fonte' : 'fontes'})
                  </span>
                </h3>
                <div className="space-y-3">
                  {portalMentions.map(mention => (
                    <SourceMentionCard key={mention.id} mention={mention} />
                  ))}
                </div>
              </section>
            )}

            {/* Especializados */}
            {specializedMentions.length > 0 && (
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">📰</span>
                  Veículos Especializados
                  <span className="text-sm font-normal text-gray-500">
                    ({specializedMentions.length} {specializedMentions.length === 1 ? 'fonte' : 'fontes'})
                  </span>
                </h3>
                <div className="space-y-3">
                  {specializedMentions.map(mention => (
                    <SourceMentionCard key={mention.id} mention={mention} />
                  ))}
                </div>
              </section>
            )}

            {/* Influenciadores */}
            {influencerMentions.length > 0 && (
              <section>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="text-2xl">👤</span>
                  Influenciadores
                  <span className="text-sm font-normal text-gray-500">
                    ({influencerMentions.length} {influencerMentions.length === 1 ? 'fonte' : 'fontes'})
                  </span>
                </h3>
                <div className="space-y-3">
                  {influencerMentions.map(mention => (
                    <SourceMentionCard key={mention.id} mention={mention} />
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
