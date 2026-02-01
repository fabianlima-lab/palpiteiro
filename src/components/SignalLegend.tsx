'use client';

import { signalConfigs } from '@/lib/signals';
import { SentimentLevel } from '@/types';

export default function SignalLegend() {
  const levels: SentimentLevel[] = [
    'very_positive',
    'positive',
    'slightly_positive',
    'neutral',
    'slightly_negative',
    'negative',
    'very_negative',
  ];

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
      <h3 className="text-lg font-bold text-gray-800 mb-4">📊 Legenda dos Sinais</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {levels.map(level => {
          const config = signalConfigs[level];
          return (
            <div
              key={level}
              className={`
                flex items-center gap-3 px-4 py-2 rounded-xl
                ${config.bgColor}
              `}
            >
              <span className="text-2xl">{config.emoji}</span>
              <span className={`font-bold text-lg ${config.color}`}>{config.arrow}</span>
              <span className={`font-medium ${config.color}`}>{config.label}</span>
            </div>
          );
        })}
      </div>
      <p className="text-xs text-gray-500 mt-4 text-center">
        Os sinais são baseados na análise qualitativa de múltiplas fontes.
      </p>
    </div>
  );
}
