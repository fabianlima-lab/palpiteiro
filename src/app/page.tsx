'use client';

import { useState } from 'react';
import { mockRumors } from '@/lib/mock-data';
import { Rumor, SentimentLevel } from '@/types';
import RumorCard from '@/components/RumorCard';
import RumorModal from '@/components/RumorModal';
import SignalLegend from '@/components/SignalLegend';
import { Search, Filter, TrendingUp, Zap } from 'lucide-react';

type CategoryFilter = 'all' | 'transfer' | 'politics' | 'entertainment' | 'business' | 'sports';
type SignalFilter = 'all' | 'positive' | 'neutral' | 'negative';

export default function Home() {
  const [selectedRumor, setSelectedRumor] = useState<Rumor | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [signalFilter, setSignalFilter] = useState<SignalFilter>('all');
  const [showLegend, setShowLegend] = useState(false);

  // Filtrar rumores
  const filteredRumors = mockRumors.filter(rumor => {
    // Search filter
    if (searchTerm && !rumor.title.toLowerCase().includes(searchTerm.toLowerCase())) {
      return false;
    }

    // Category filter
    if (categoryFilter !== 'all' && rumor.category !== categoryFilter) {
      return false;
    }

    // Signal filter
    if (signalFilter !== 'all') {
      const positiveSignals: SentimentLevel[] = ['very_positive', 'positive', 'slightly_positive'];
      const negativeSignals: SentimentLevel[] = ['very_negative', 'negative', 'slightly_negative'];

      if (signalFilter === 'positive' && !positiveSignals.includes(rumor.signal)) {
        return false;
      }
      if (signalFilter === 'negative' && !negativeSignals.includes(rumor.signal)) {
        return false;
      }
      if (signalFilter === 'neutral' && rumor.signal !== 'neutral') {
        return false;
      }
    }

    return true;
  });

  const categoryOptions = [
    { value: 'all', label: '🎯 Todos' },
    { value: 'transfer', label: '⚽ Transferências' },
    { value: 'sports', label: '🏆 Esportes' },
    { value: 'entertainment', label: '🎬 Entretenimento' },
    { value: 'politics', label: '🏛️ Política' },
    { value: 'business', label: '💼 Negócios' },
  ];

  const signalOptions = [
    { value: 'all', label: '📊 Todos os sinais' },
    { value: 'positive', label: '🔥 Positivos' },
    { value: 'neutral', label: '😐 Neutros' },
    { value: 'negative', label: '❄️ Negativos' },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center">
                <Zap className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Palpiteiro
                </h1>
                <p className="text-sm text-gray-500">Análise de Rumores em Tempo Real</p>
              </div>
            </div>
            <button
              onClick={() => setShowLegend(!showLegend)}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
            >
              <TrendingUp size={18} />
              <span className="hidden sm:inline">Legenda</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Legend */}
        {showLegend && (
          <div className="mb-6 animate-fade-in">
            <SignalLegend />
          </div>
        )}

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-md p-4 mb-6 border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Buscar rumores..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value as CategoryFilter)}
                className="pl-10 pr-8 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer min-w-[180px]"
              >
                {categoryOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Signal Filter */}
            <div className="relative">
              <select
                value={signalFilter}
                onChange={(e) => setSignalFilter(e.target.value as SignalFilter)}
                className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none cursor-pointer min-w-[180px]"
              >
                {signalOptions.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap gap-4 mb-6">
          <div className="bg-white px-4 py-2 rounded-xl shadow-sm border border-gray-100">
            <span className="text-gray-500 text-sm">Total de rumores:</span>
            <span className="ml-2 font-bold text-gray-800">{filteredRumors.length}</span>
          </div>
          <div className="bg-green-50 px-4 py-2 rounded-xl shadow-sm border border-green-100">
            <span className="text-green-600 text-sm">🔥 Tendência positiva:</span>
            <span className="ml-2 font-bold text-green-700">
              {filteredRumors.filter(r => ['very_positive', 'positive', 'slightly_positive'].includes(r.signal)).length}
            </span>
          </div>
          <div className="bg-red-50 px-4 py-2 rounded-xl shadow-sm border border-red-100">
            <span className="text-red-600 text-sm">❄️ Tendência negativa:</span>
            <span className="ml-2 font-bold text-red-700">
              {filteredRumors.filter(r => ['very_negative', 'negative', 'slightly_negative'].includes(r.signal)).length}
            </span>
          </div>
        </div>

        {/* Rumors Grid */}
        {filteredRumors.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRumors.map(rumor => (
              <RumorCard
                key={rumor.id}
                rumor={rumor}
                onClick={() => setSelectedRumor(rumor)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Nenhum rumor encontrado
            </h3>
            <p className="text-gray-500">
              Tente ajustar os filtros ou buscar por outro termo.
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedRumor && (
        <RumorModal
          rumor={selectedRumor}
          onClose={() => setSelectedRumor(null)}
        />
      )}

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-md border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-gray-500 text-sm">
            ⚡ Palpiteiro — Análise inteligente de rumores baseada em convergência de fontes
          </p>
          <p className="text-gray-400 text-xs mt-2">
            Os sinais visuais representam análises qualitativas. Consulte sempre as fontes originais.
          </p>
        </div>
      </footer>
    </main>
  );
}
