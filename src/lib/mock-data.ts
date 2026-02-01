import { Rumor, Source } from '@/types';

// Fontes de exemplo
export const sources: Record<string, Source> = {
  // Portais tradicionais
  globo: {
    id: 'globo',
    name: 'Globo.com',
    type: 'portal',
    logo: '🌐',
    url: 'https://globo.com',
  },
  uol: {
    id: 'uol',
    name: 'UOL',
    type: 'portal',
    logo: '📰',
    url: 'https://uol.com.br',
  },
  g1: {
    id: 'g1',
    name: 'G1',
    type: 'portal',
    logo: '📺',
    url: 'https://g1.globo.com',
  },
  terra: {
    id: 'terra',
    name: 'Terra',
    type: 'portal',
    logo: '🌍',
    url: 'https://terra.com.br',
  },
  folha: {
    id: 'folha',
    name: 'Folha de S.Paulo',
    type: 'portal',
    logo: '📄',
    url: 'https://folha.uol.com.br',
  },
  estadao: {
    id: 'estadao',
    name: 'Estadão',
    type: 'portal',
    logo: '📰',
    url: 'https://estadao.com.br',
  },

  // Especializados em esportes
  ge: {
    id: 'ge',
    name: 'ge.globo',
    type: 'specialized',
    logo: '⚽',
    url: 'https://ge.globo.com',
  },
  espn: {
    id: 'espn',
    name: 'ESPN Brasil',
    type: 'specialized',
    logo: '🏆',
    url: 'https://espn.com.br',
  },
  lance: {
    id: 'lance',
    name: 'Lance!',
    type: 'specialized',
    logo: '🎯',
    url: 'https://lance.com.br',
  },

  // Influenciadores
  veneCasagrande: {
    id: 'veneCasagrande',
    name: 'Venê Casagrande',
    type: 'influencer',
    logo: '👤',
    url: 'https://twitter.com/venaborges',
  },
  fabrizioRomano: {
    id: 'fabrizioRomano',
    name: 'Fabrizio Romano',
    type: 'influencer',
    logo: '✅',
    url: 'https://twitter.com/FabrizioRomano',
  },
  jorgeNicola: {
    id: 'jorgeNicola',
    name: 'Jorge Nicola',
    type: 'influencer',
    logo: '🎙️',
    url: 'https://twitter.com/jorgeaborges',
  },
  andrezaDrummond: {
    id: 'andrezaDrummond',
    name: 'Andreza Drummond',
    type: 'influencer',
    logo: '📱',
    url: 'https://twitter.com/andrezadrummond',
  },
};

// Rumores de exemplo
export const mockRumors: Rumor[] = [
  {
    id: '1',
    title: 'Neymar pode voltar ao Santos em 2025',
    description: 'Fontes indicam que o jogador está em negociações avançadas para retornar ao clube que o revelou.',
    category: 'transfer',
    imageUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
    signal: 'very_positive',
    trending: 'up',
    mentions: [
      {
        id: 'm1',
        source: sources.globo,
        content: 'Segundo apuração da Globo, Neymar já sinalizou positivamente para o Santos. As conversas estão em estágio avançado e o jogador pode ser anunciado nas próximas semanas.',
        url: 'https://globo.com/esportes/neymar-santos',
        publishedAt: new Date('2025-01-30T14:00:00'),
        sentiment: 'very_positive',
      },
      {
        id: 'm2',
        source: sources.ge,
        content: 'GE apurou com exclusividade: Neymar aceitou reduzir salário para jogar no Santos. Contrato seria de 2 anos.',
        url: 'https://ge.globo.com/neymar',
        publishedAt: new Date('2025-01-30T10:00:00'),
        sentiment: 'very_positive',
      },
      {
        id: 'm3',
        source: sources.veneCasagrande,
        content: 'INFORMAÇÃO: Neymar ao Santos é real. Conversei com pessoas próximas ao jogador e a volta está muito encaminhada. 🚨',
        url: 'https://twitter.com/veneboges/status/123',
        publishedAt: new Date('2025-01-29T22:00:00'),
        sentiment: 'positive',
      },
      {
        id: 'm4',
        source: sources.espn,
        content: 'ESPN confirma interesse mútuo entre Neymar e Santos. Representantes do jogador estiveram em São Paulo esta semana.',
        url: 'https://espn.com.br/neymar-santos',
        publishedAt: new Date('2025-01-29T18:00:00'),
        sentiment: 'positive',
      },
    ],
    createdAt: new Date('2025-01-25'),
    updatedAt: new Date('2025-01-30'),
  },
  {
    id: '2',
    title: 'Gabigol negocia com clube europeu',
    description: 'O atacante estaria em conversas com clube da Arábia Saudita após deixar o Flamengo.',
    category: 'transfer',
    imageUrl: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=400',
    signal: 'positive',
    trending: 'stable',
    mentions: [
      {
        id: 'm5',
        source: sources.lance,
        content: 'Lance! apurou que Gabigol recebeu proposta milionária da Arábia Saudita. Jogador analisa a oferta.',
        url: 'https://lance.com.br/gabigol',
        publishedAt: new Date('2025-01-30T12:00:00'),
        sentiment: 'positive',
      },
      {
        id: 'm6',
        source: sources.jorgeNicola,
        content: 'Gabigol tem proposta concreta de clube saudita. Valores chegam a R$ 50 milhões por temporada.',
        url: 'https://twitter.com/jorgenicola/status/456',
        publishedAt: new Date('2025-01-29T20:00:00'),
        sentiment: 'positive',
      },
      {
        id: 'm7',
        source: sources.uol,
        content: 'UOL Esporte confirma que representantes de Gabigol viajaram para a Arábia Saudita.',
        url: 'https://uol.com.br/esporte/gabigol',
        publishedAt: new Date('2025-01-28T15:00:00'),
        sentiment: 'slightly_positive',
      },
    ],
    createdAt: new Date('2025-01-26'),
    updatedAt: new Date('2025-01-30'),
  },
  {
    id: '3',
    title: 'Vini Jr pode deixar o Real Madrid',
    description: 'Rumores sobre uma possível saída do brasileiro do clube merengue ganham força.',
    category: 'transfer',
    imageUrl: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=400',
    signal: 'slightly_negative',
    trending: 'down',
    mentions: [
      {
        id: 'm8',
        source: sources.globo,
        content: 'Real Madrid nega qualquer negociação envolvendo Vini Jr. Clube considera o brasileiro inegociável.',
        url: 'https://globo.com/esportes/vini-jr',
        publishedAt: new Date('2025-01-30T16:00:00'),
        sentiment: 'negative',
      },
      {
        id: 'm9',
        source: sources.fabrizioRomano,
        content: 'Here we go... NOT! Vini Jr has no intention to leave Real Madrid. The club also confirmed he is not for sale. ❌',
        url: 'https://twitter.com/FabrizioRomano/status/789',
        publishedAt: new Date('2025-01-30T14:00:00'),
        sentiment: 'very_negative',
      },
      {
        id: 'm10',
        source: sources.espn,
        content: 'Especulações sobre Vini Jr são infundadas, segundo fontes próximas ao jogador.',
        url: 'https://espn.com.br/vini-jr',
        publishedAt: new Date('2025-01-29T10:00:00'),
        sentiment: 'negative',
      },
    ],
    createdAt: new Date('2025-01-27'),
    updatedAt: new Date('2025-01-30'),
  },
  {
    id: '4',
    title: 'Endrick titular no Real Madrid',
    description: 'Jovem brasileiro pode ganhar mais minutos no time principal.',
    category: 'sports',
    imageUrl: 'https://images.unsplash.com/photo-1459865264687-595d652de67e?w=400',
    signal: 'neutral',
    trending: 'stable',
    mentions: [
      {
        id: 'm11',
        source: sources.ge,
        content: 'Ancelotti elogia Endrick mas não confirma titularidade. "Ele está evoluindo bem", disse o técnico.',
        url: 'https://ge.globo.com/endrick',
        publishedAt: new Date('2025-01-30T11:00:00'),
        sentiment: 'neutral',
      },
      {
        id: 'm12',
        source: sources.estadao,
        content: 'Endrick segue como opção no banco de reservas do Real Madrid. Adaptação ao futebol europeu é natural.',
        url: 'https://estadao.com.br/esportes/endrick',
        publishedAt: new Date('2025-01-29T14:00:00'),
        sentiment: 'neutral',
      },
    ],
    createdAt: new Date('2025-01-28'),
    updatedAt: new Date('2025-01-30'),
  },
  {
    id: '5',
    title: 'Marta vai se aposentar após as Olimpíadas',
    description: 'A rainha do futebol pode encerrar sua carreira após Paris 2024.',
    category: 'sports',
    imageUrl: 'https://images.unsplash.com/photo-1518604666860-9ed391f76460?w=400',
    signal: 'very_negative',
    trending: 'down',
    mentions: [
      {
        id: 'm13',
        source: sources.globo,
        content: 'Marta desmente aposentadoria: "Ainda tenho muito a dar ao futebol", disse em entrevista exclusiva.',
        url: 'https://globo.com/esportes/marta',
        publishedAt: new Date('2025-01-30T09:00:00'),
        sentiment: 'very_negative',
      },
      {
        id: 'm14',
        source: sources.folha,
        content: 'Marta renova contrato com Orlando Pride até 2026, afastando rumores de aposentadoria.',
        url: 'https://folha.uol.com.br/esporte/marta',
        publishedAt: new Date('2025-01-29T17:00:00'),
        sentiment: 'very_negative',
      },
    ],
    createdAt: new Date('2025-01-20'),
    updatedAt: new Date('2025-01-30'),
  },
];

export function getRumorById(id: string): Rumor | undefined {
  return mockRumors.find(r => r.id === id);
}

export function getRumorsByCategory(category: string): Rumor[] {
  return mockRumors.filter(r => r.category === category);
}
