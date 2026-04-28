export type Platform = 'eBay' | 'Vinted' | 'Leboncoin'
export type TCG = 'Pokémon' | 'One Piece'
export type Condition = 'Raw NM' | 'Raw LP' | 'PSA 9' | 'PSA 10' | 'BGS 9.5' | 'CGC 9'

export type Deal = {
  id: string
  cardName: string
  set: string
  cardNumber: string
  tcg: TCG
  price: number
  marketValue: number
  condition: Condition
  platform: Platform
  foundMinutesAgo: number
  imageUrl: string
  url: string
  hot?: boolean
}

export type Alert = {
  id: string
  status: boolean
  query: string
  set: string
  tcg: TCG
  maxPrice: number
  condition: Condition
  platforms: Platform[]
  matchesToday: number
}

export const HOT_DEALS: Deal[] = [
  {
    id: 'd1',
    cardName: 'Charizard ex',
    set: '151',
    cardNumber: '199/165',
    tcg: 'Pokémon',
    price: 142,
    marketValue: 235,
    condition: 'Raw NM',
    platform: 'Vinted',
    foundMinutesAgo: 3,
    imageUrl: '/cards/charizard-ex-151.jpg',
    url: '#',
    hot: true,
  },
  {
    id: 'd2',
    cardName: 'Monkey D. Luffy Leader',
    set: 'OP-01 Romance Dawn',
    cardNumber: 'OP01-003',
    tcg: 'One Piece',
    price: 58,
    marketValue: 95,
    condition: 'Raw NM',
    platform: 'eBay',
    foundMinutesAgo: 7,
    imageUrl: '/cards/luffy-leader-romance-dawn.jpg',
    url: '#',
    hot: true,
  },
  {
    id: 'd3',
    cardName: 'Pikachu Illustrator',
    set: 'Promo',
    cardNumber: 'CoroCoro',
    tcg: 'Pokémon',
    price: 28,
    marketValue: 42,
    condition: 'PSA 9',
    platform: 'eBay',
    foundMinutesAgo: 12,
    imageUrl: '/cards/pikachu-promo-illustrator.jpg',
    url: '#',
  },
  {
    id: 'd4',
    cardName: 'Roronoa Zoro Parallel',
    set: 'OP-02 Paramount War',
    cardNumber: 'OP02-098',
    tcg: 'One Piece',
    price: 74,
    marketValue: 110,
    condition: 'Raw NM',
    platform: 'Leboncoin',
    foundMinutesAgo: 18,
    imageUrl: '/cards/zoro-parallel-paramount-war.jpg',
    url: '#',
  },
  {
    id: 'd5',
    cardName: 'Umbreon V Alt Art',
    set: 'Evolving Skies',
    cardNumber: '215/203',
    tcg: 'Pokémon',
    price: 380,
    marketValue: 520,
    condition: 'PSA 10',
    platform: 'eBay',
    foundMinutesAgo: 24,
    imageUrl: '/cards/umbreon-v-alt-art-evolving-skies.jpg',
    url: '#',
    hot: true,
  },
]

export const ALL_DEALS: Deal[] = [
  ...HOT_DEALS,
  {
    id: 'd6',
    cardName: 'Lugia V Alt Art',
    set: 'Silver Tempest',
    cardNumber: '186/195',
    tcg: 'Pokémon',
    price: 165,
    marketValue: 230,
    condition: 'Raw NM',
    platform: 'Vinted',
    foundMinutesAgo: 32,
    imageUrl: '/cards/lugia-v-alt-art-silver-tempest.jpg',
    url: '#',
  },
  {
    id: 'd7',
    cardName: 'Nico Robin Leader',
    set: 'OP-03 Pillars of Strength',
    cardNumber: 'OP03-040',
    tcg: 'One Piece',
    price: 42,
    marketValue: 65,
    condition: 'Raw NM',
    platform: 'eBay',
    foundMinutesAgo: 45,
    imageUrl: '/cards/nico-robin-leader-pillars-of-strength.jpg',
    url: '#',
  },
  {
    id: 'd8',
    cardName: 'Giratina V Alt Art',
    set: 'Lost Origin',
    cardNumber: '186/196',
    tcg: 'Pokémon',
    price: 210,
    marketValue: 295,
    condition: 'PSA 10',
    platform: 'eBay',
    foundMinutesAgo: 58,
    imageUrl: '/cards/giratina-v-alt-art-lost-origin.jpg',
    url: '#',
  },
  {
    id: 'd9',
    cardName: 'Portgas D. Ace SR',
    set: 'OP-02 Paramount War',
    cardNumber: 'OP02-013',
    tcg: 'One Piece',
    price: 38,
    marketValue: 58,
    condition: 'Raw NM',
    platform: 'Leboncoin',
    foundMinutesAgo: 72,
    imageUrl: '/cards/ace-sr-paramount-war.jpg',
    url: '#',
  },
  {
    id: 'd10',
    cardName: 'Rayquaza VMAX Alt Art',
    set: 'Evolving Skies',
    cardNumber: '218/203',
    tcg: 'Pokémon',
    price: 290,
    marketValue: 410,
    condition: 'Raw NM',
    platform: 'eBay',
    foundMinutesAgo: 95,
    imageUrl: '/cards/rayquaza-vmax-alt-art-evolving-skies.jpg',
    url: '#',
  },
  {
    id: 'd11',
    cardName: 'Trafalgar Law Leader',
    set: 'OP-02 Paramount War',
    cardNumber: 'OP02-047',
    tcg: 'One Piece',
    price: 22,
    marketValue: 38,
    condition: 'Raw NM',
    platform: 'Vinted',
    foundMinutesAgo: 110,
    imageUrl: '/cards/law-leader-paramount-war.jpg',
    url: '#',
  },
  {
    id: 'd12',
    cardName: 'Moonbreon — Umbreon VMAX',
    set: 'Evolving Skies',
    cardNumber: '215/203',
    tcg: 'Pokémon',
    price: 720,
    marketValue: 980,
    condition: 'PSA 10',
    platform: 'eBay',
    foundMinutesAgo: 140,
    imageUrl: '/cards/umbreon-vmax-moonbreon-evolving-skies.jpg',
    url: '#',
  },
]

export const ALERTS: Alert[] = [
  {
    id: 'a1',
    status: true,
    query: 'Charizard ex',
    set: '151',
    tcg: 'Pokémon',
    maxPrice: 180,
    condition: 'Raw NM',
    platforms: ['eBay', 'Vinted'],
    matchesToday: 12,
  },
  {
    id: 'a2',
    status: true,
    query: 'Umbreon V Alt Art',
    set: 'Evolving Skies',
    tcg: 'Pokémon',
    maxPrice: 450,
    condition: 'PSA 10',
    platforms: ['eBay'],
    matchesToday: 3,
  },
  {
    id: 'a3',
    status: true,
    query: 'Luffy Leader',
    set: 'OP-01 Romance Dawn',
    tcg: 'One Piece',
    maxPrice: 70,
    condition: 'Raw NM',
    platforms: ['eBay', 'Vinted', 'Leboncoin'],
    matchesToday: 18,
  },
  {
    id: 'a4',
    status: false,
    query: 'Zoro Parallel',
    set: 'OP-02 Paramount War',
    tcg: 'One Piece',
    maxPrice: 90,
    condition: 'Raw NM',
    platforms: ['Vinted', 'Leboncoin'],
    matchesToday: 0,
  },
  {
    id: 'a5',
    status: true,
    query: 'Lugia V Alt Art',
    set: 'Silver Tempest',
    tcg: 'Pokémon',
    maxPrice: 200,
    condition: 'Raw NM',
    platforms: ['eBay', 'Vinted'],
    matchesToday: 7,
  },
  {
    id: 'a6',
    status: true,
    query: 'Moonbreon',
    set: 'Evolving Skies',
    tcg: 'Pokémon',
    maxPrice: 850,
    condition: 'PSA 10',
    platforms: ['eBay'],
    matchesToday: 2,
  },
  {
    id: 'a7',
    status: true,
    query: 'Pikachu Illustrator Promo',
    set: 'Promo',
    tcg: 'Pokémon',
    maxPrice: 35,
    condition: 'PSA 9',
    platforms: ['eBay', 'Vinted'],
    matchesToday: 5,
  },
  {
    id: 'a8',
    status: false,
    query: 'Nico Robin Leader',
    set: 'OP-03 Pillars of Strength',
    tcg: 'One Piece',
    maxPrice: 60,
    condition: 'Raw NM',
    platforms: ['eBay', 'Leboncoin'],
    matchesToday: 0,
  },
  {
    id: 'a9',
    status: true,
    query: 'Rayquaza VMAX Alt',
    set: 'Evolving Skies',
    tcg: 'Pokémon',
    maxPrice: 350,
    condition: 'Raw NM',
    platforms: ['eBay', 'Vinted', 'Leboncoin'],
    matchesToday: 9,
  },
  {
    id: 'a10',
    status: true,
    query: 'Trafalgar Law Leader',
    set: 'OP-02 Paramount War',
    tcg: 'One Piece',
    maxPrice: 30,
    condition: 'Raw NM',
    platforms: ['Vinted'],
    matchesToday: 4,
  },
]

export function formatTimeAgo(minutes: number): string {
  if (minutes < 1) return 'just now'
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.floor(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  return `${days}d ago`
}

export function discountPercent(price: number, market: number): number {
  if (market <= 0) return 0
  return Math.round(((market - price) / market) * 100)
}
