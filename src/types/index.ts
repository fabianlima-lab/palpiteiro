// Tipos principais do sistema

export type SentimentLevel =
  | 'very_positive'    // 🔥 Seta para cima
  | 'positive'         // 😍 Seta diagonal para cima
  | 'slightly_positive'// 😊 Levemente positivo
  | 'neutral'          // 😐 Neutro
  | 'slightly_negative'// 😕 Levemente negativo
  | 'negative'         // 😟 Seta diagonal para baixo
  | 'very_negative';   // ❄️ Seta para baixo

export interface Source {
  id: string;
  name: string;
  type: 'influencer' | 'portal' | 'specialized';
  logo?: string;
  url: string;
}

export interface SourceMention {
  id: string;
  source: Source;
  content: string;
  url: string;
  publishedAt: Date;
  sentiment: SentimentLevel;
}

export interface Rumor {
  id: string;
  title: string;
  description: string;
  category: 'transfer' | 'politics' | 'entertainment' | 'business' | 'sports';
  imageUrl?: string;
  signal: SentimentLevel;
  trending: 'up' | 'down' | 'stable';
  mentions: SourceMention[];
  createdAt: Date;
  updatedAt: Date;
}

export interface SignalConfig {
  level: SentimentLevel;
  emoji: string;
  label: string;
  color: string;
  bgColor: string;
  arrow: string;
}
