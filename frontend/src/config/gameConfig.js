/**
 * Lucky Jet Tracker - Game Configuration
 * Provider: 1win Games
 */

export const GAME_CONFIG = {
  id: 'luckyjet',
  name: 'Lucky Jet',
  slug: 'lucky-jet',
  provider: '1win Games',
  providerWebsite: 'https://1win.games',

  rtp: 97.0,
  houseEdge: 3.0,
  maxMultiplier: 10000,
  minBet: 0.10,
  maxBet: 1000,

  domain: 'luckyjettracker.com',
  trademark: 'Lucky Jet™ is a trademark of 1win Games.',
  description: 'Jetpack man flying higher with increasing multiplier.',

  theme: {
    primary: '#059669',
    secondary: '#10b981',
    accent: '#f59e0b',
    gradient: 'from-emerald-600 to-teal-500',
    darkBg: '#052e16',
    cardBg: '#14532d',
  },

  demoUrl: 'https://1win.games/lucky-jet',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  apiBaseUrl: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  gameId: 'luckyjet',

  features: ['jetpackTheme', 'provablyFair', 'autoCashout'],

  primaryMarkets: ['RU', 'UA', 'KZ', 'BY'],

  emails: {
    contact: 'contact@luckyjettracker.com',
    legal: 'legal@luckyjettracker.com',
  },

  seo: {
    title: 'Lucky Jet Tracker - Jetpack Crash Game Statistics',
    description: 'Real-time Lucky Jet game statistics from 1win Games. Track jetpack flight multipliers.',
    keywords: ['lucky jet', 'lucky jet game', '1win lucky jet', 'jetpack crash game'],
  },
}

export const CHART_COLORS = [
  '#059669', '#10b981', '#34d399', '#6ee7b7',
  '#f59e0b', '#fbbf24', '#fcd34d', '#fde68a'
]

export default GAME_CONFIG
