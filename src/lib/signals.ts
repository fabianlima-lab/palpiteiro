import { SentimentLevel, SignalConfig } from '@/types';

export const signalConfigs: Record<SentimentLevel, SignalConfig> = {
  very_positive: {
    level: 'very_positive',
    emoji: '🔥',
    label: 'Muito provável',
    color: 'text-green-600',
    bgColor: 'bg-green-100',
    arrow: '↑',
  },
  positive: {
    level: 'positive',
    emoji: '😍',
    label: 'Provável',
    color: 'text-green-500',
    bgColor: 'bg-green-50',
    arrow: '↗',
  },
  slightly_positive: {
    level: 'slightly_positive',
    emoji: '😊',
    label: 'Tendência positiva',
    color: 'text-lime-500',
    bgColor: 'bg-lime-50',
    arrow: '↗',
  },
  neutral: {
    level: 'neutral',
    emoji: '😐',
    label: 'Incerto',
    color: 'text-gray-500',
    bgColor: 'bg-gray-100',
    arrow: '→',
  },
  slightly_negative: {
    level: 'slightly_negative',
    emoji: '😕',
    label: 'Tendência negativa',
    color: 'text-orange-500',
    bgColor: 'bg-orange-50',
    arrow: '↘',
  },
  negative: {
    level: 'negative',
    emoji: '😟',
    label: 'Improvável',
    color: 'text-red-400',
    bgColor: 'bg-red-50',
    arrow: '↘',
  },
  very_negative: {
    level: 'very_negative',
    emoji: '❄️',
    label: 'Muito improvável',
    color: 'text-red-600',
    bgColor: 'bg-red-100',
    arrow: '↓',
  },
};

export function getSignalConfig(level: SentimentLevel): SignalConfig {
  return signalConfigs[level];
}
